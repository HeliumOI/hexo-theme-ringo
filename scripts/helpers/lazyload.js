'use strict';

hexo.extend.helper.register('lazyloadImage', function (html) {
    const lazyload = this.theme && this.theme.lazyload;
    if (!lazyload || !lazyload.enable || !lazyload.loading_image || typeof html !== 'string') {
        return html;
    }
    const loading = this.url_for(lazyload.loading_image);

    return html.replace(/(<img\b[^>]*?)\s+src="([^"]*)"([^>]*>)/gim, (match, p1, p2, p3) => {
        // Preserve responsive images and images already handled by another plugin.
        if (/\s(?:srcset|data-src|data-srcset)\s*=/i.test(match) || p2 === loading) {
            return match;
        }
        return `${p1} src="${p2}" srcset="${loading}" data-srcset="${p2}"${p3}`;
    });
});
