import Link from 'next/link';
import { getPostData, getAllPostIds } from '../../../lib/posts';

export async function generateMetadata({ params }) {
    const { id } = await params;
    const postData = await getPostData(id);
    return {
        title: `${postData.title} | 整体院やまもと`,
        description: postData.description,
        alternates: { canonical: `/blog/${id}` },
        openGraph: {
            title: postData.title,
            description: postData.description,
            url: `/blog/${id}`,
            siteName: '整体院やまもと',
            locale: 'ja_JP',
            type: 'article',
            publishedTime: postData.date,
            images: [{ url: '/images/top_hero.jpg', width: 1200, height: 630 }],
        },
    };
}

const SITE_URL = 'https://yamamoto-hp.vercel.app';

function buildJsonLd(postData) {
    const url = `${SITE_URL}/blog/${postData.id}`;
    const items = [
        {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: postData.title,
            description: postData.description,
            datePublished: postData.date,
            dateModified: postData.updated || postData.date,
            inLanguage: 'ja',
            mainEntityOfPage: url,
            url,
            image: `${SITE_URL}/images/top_hero.jpg`,
            author: {
                '@type': 'Person',
                name: '山本',
                alternateName: '中部の骨盤先生',
                jobTitle: '整体院やまもと 院長',
            },
            publisher: {
                '@type': 'Organization',
                name: '整体院やまもと',
                url: SITE_URL,
                address: {
                    '@type': 'PostalAddress',
                    addressLocality: '倉吉市',
                    addressRegion: '鳥取県',
                    addressCountry: 'JP',
                },
            },
        },
    ];

    if (Array.isArray(postData.faq) && postData.faq.length > 0) {
        items.push({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: postData.faq.map((item) => ({
                '@type': 'Question',
                name: item.q,
                acceptedAnswer: { '@type': 'Answer', text: item.a },
            })),
        });
    }

    return items;
}

// Generate static params for export
export async function generateStaticParams() {
    const paths = getAllPostIds();
    return paths.map((path) => ({
        id: path.params.id,
    }));
}

export default async function Post({ params }) {
    const { id } = await params;
    const postData = await getPostData(id);

    return (
        <div className="section">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(postData)) }}
            />
            <div className="container" style={{ maxWidth: '800px' }}>
                <div style={{ marginBottom: '30px' }}>
                    <Link href="/blog" style={{ color: '#8EB8B8', textDecoration: 'none' }}>
                        &larr; ブログ一覧に戻る
                    </Link>
                </div>

                <article className="card" style={{ padding: '40px' }}>
                    <div style={{ marginBottom: '20px', borderBottom: '1px solid #eee', paddingBottom: '20px' }}>
                        <div style={{ color: '#888', marginBottom: '10px' }}>{postData.date}</div>
                        <h1 style={{ fontSize: '2rem', marginBottom: '0' }}>{postData.title}</h1>
                    </div>

                    <div
                        dangerouslySetInnerHTML={{ __html: postData.contentHtml }}
                        style={{ lineHeight: '1.8' }}
                        className="prose"
                    />
                </article>
            </div>
        </div>
    );
}
