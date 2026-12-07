export default function robots() {
    return {
        rules: [{ userAgent: '*', allow: '/' }],
        sitemap: 'https://yamamoto-hp.vercel.app/sitemap.xml',
    };
}
