'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const site = fs.mkdtempSync(path.join(os.tmpdir(), 'ringo-hexo-'));
const theme = path.join(site, 'themes', 'ringo');
const root = path.resolve(__dirname, '..');
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
function write(file, content) {
    const target = path.join(site, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, content);
}
function run(command, args) {
    const result = spawnSync(command, args, { cwd: site, stdio: 'inherit', shell: process.platform === 'win32' && command === npm });
    if (result.error) throw result.error;
    assert.equal(result.status, 0, command + ' failed');
}
function html(file, expected) {
    const result = fs.readFileSync(path.join(site, 'public', file), 'utf8');
    assert.match(result, /<!DOCTYPE html>/i, file + ' has no Ringo layout');
    assert.match(result, expected, file);
    return result;
}

try {
    fs.mkdirSync(theme, { recursive: true });
    for (const name of ['layout', 'languages', 'scripts', 'source', '_config.yml', 'package.json']) {
        fs.cpSync(path.join(root, name), path.join(theme, name), { recursive: true });
    }
    write('package.json', JSON.stringify({
        name: 'ringo-smoke-site', version: '1.0.0', private: true,
        hexo: { version: '8.1.2' },
        dependencies: {
            hexo: '8.1.2',
            'hexo-generator-index': '^4.0.0',
            'hexo-generator-archive': '^2.0.0',
            'hexo-generator-category': '^2.0.0',
            'hexo-generator-tag': '^2.0.0',
            'hexo-renderer-ejs': '^2.0.0',
            'hexo-renderer-marked': '^7.0.0',
            'hexo-renderer-stylus': '^3.0.1'
        }
    }));
    write('_config.yml', 'title: Ringo Smoke Test\nauthor: Ringo\nurl: https://example.com/blog/\nroot: /blog/\ntheme: ringo\nsyntax_highlighter: \npermalink: posts/:title/\ncategory_map:\n  Demo: demo-slug\nindex_generator:\n  per_page: 1\n');
    write('source/_posts/sample.md', '---\ntitle: Sample Post\ndate: 2020-01-01 00:00:00\ncategories: Demo\ntags: [Example]\n---\n\nSample body\n\n<!-- more -->\n\n![Example](/example.png)\n\n```js\nconst x = 1;\n```\n');
    write('source/_posts/second.md', '---\ntitle: Second Post\ndate: 2020-01-02 00:00:00\n---\nSecond body\n');
    for (const type of ['about', 'categories', 'tags', 'friends']) {
        write('source/' + type + '/index.md', '---\ntitle: ' + type + '\ntype: ' + type + '\n---\nPage body\n');
    }
    write('source/custom/index.md', '---\ntitle: Custom Page\n---\nCustom page content\n');
    write('source/_data/links.yml', 'Example Friend:\n  url: https://example.org\n  img: /example.png\n  text: Friend description\n');
    run(npm, ['install', '--no-audit', '--no-fund']);
    run(npm, ['exec', '--', 'hexo', 'generate']);
    html('index.html', /Second Post/);
    html('page/2/index.html', /Sample Post/);
    const post = html('posts/sample/index.html', /Sample body/);
    assert.match(post, /<pre>\s*<code/);
    assert.match(post, /data-srcset="[^"]*example\.png"/);
    assert.match(post, /srcset="\/blog\/img\/loading\.gif"/);
    assert.match(post, /MathJax\.js/);
    html('archives/index.html', /Sample Post/);
    html('categories/demo-slug/index.html', /Sample Post/);
    html('tags/Example/index.html', /Sample Post/);
    html('categories/index.html', /\/blog\/categories\/demo-slug\//);
    html('tags/index.html', /Example/);
    html('friends/index.html', /Example Friend/);
    html('about/index.html', /Page body/);
    html('custom/index.html', /Custom page content/);
    for (const file of ['grid.css', 'custom.css', 'ringo.css']) {
        assert.ok(fs.statSync(path.join(site, 'public', 'css', file)).size > 0, file);
    }
    console.log('Ringo Hexo 8.1.2 smoke test passed.');
} finally {
    fs.rmSync(site, { recursive: true, force: true });
}
