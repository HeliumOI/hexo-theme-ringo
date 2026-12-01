#!/usr/bin/env bash
set -euo pipefail
repo="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
work="$(mktemp -d)"
server_pid=""
cleanup() {
    if [[ -n "$server_pid" ]]; then kill -- "-$server_pid" 2>/dev/null || true; fi
    rm -rf "$work"
}
trap cleanup EXIT
snippet() {
    awk -v marker="<!-- test:$1 -->" '
        $0 == marker { found=1; next }
        found && /^\x60\x60\x60/ { if (inside) exit; inside=1; next }
        inside { print }
    ' "$repo/README.md"
}
cd "$work"
eval "$(snippet init)"
# Resolve the documented clone URL to the candidate checkout under test.
export GIT_CONFIG_COUNT=1
export GIT_CONFIG_KEY_0="url.file://$repo.insteadOf"
export GIT_CONFIG_VALUE_0="https://github.com/HeliumOI/hexo-theme-ringo.git"
eval "$(snippet install)"
unset GIT_CONFIG_COUNT GIT_CONFIG_KEY_0 GIT_CONFIG_VALUE_0
node - "$(snippet site-config)" <<'NODE'
const fs = require('node:fs');
const yaml = require('js-yaml');
const config = yaml.load(fs.readFileSync('_config.yml', 'utf8'));
Object.assign(config, yaml.load(process.argv[2]));
fs.writeFileSync('_config.yml', yaml.dump(config));
NODE
snippet theme-config > _config.ringo.yml
eval "$(snippet new)"
snippet about > source/about/index.md
for type in categories tags friends; do
    printf -- '---\ntitle: %s\ntype: %s\n---\n' "$type" "$type" > "source/$type/index.md"
done
mkdir -p source/_data
snippet links > source/_data/links.yml
eval "$(snippet build)"
grep -q 'Hello Ringo' public/index.html
grep -q '友情链接' public/index.html
grep -q '你好，这是我的个人博客。' public/about/index.html
grep -q '示例博客' public/friends/index.html
for page in archives categories tags; do
    test -s "public/$page/index.html"
    grep -qi '<!DOCTYPE html>' "public/$page/index.html"
done
for css in grid custom ringo; do test -s "public/css/$css.css"; done
setsid bash -c "$(snippet server)" > "$work/server.log" 2>&1 &
server_pid=$!
for attempt in $(seq 1 30); do
    if curl -fsS http://localhost:4000/ > "$work/home.html"; then break; fi
    if ! kill -0 "$server_pid" 2>/dev/null; then cat "$work/server.log"; exit 1; fi
    sleep 1
done
grep -q 'Hello Ringo' "$work/home.html"
curl -fsS http://localhost:4000/css/ringo.css > "$work/ringo.css"
test -s "$work/ringo.css"
echo "README installation and HTTP preview test passed."
