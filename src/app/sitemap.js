import { getSortedPostsData } from '../lib/posts';

const SITE_URL = 'https://yamamoto-hp.vercel.app';

export default function sitemap() {
    const pages = ['', '/services', '/first-visit', '/reviews', '/faq', '/access', '/contact', '/blog', '/privacy'].map(
        (path) => ({ url: `${SITE_URL}${path}` })
    );

    const posts = getSortedPostsData().map((post) => ({
        url: `${SITE_URL}/blog/${post.id}`,
        lastModified: post.updated || post.date,
    }));

    return [...pages, ...posts];
}
