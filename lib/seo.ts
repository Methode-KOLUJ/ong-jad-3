import { Metadata } from 'next';

interface SEOProps {
    title?: string;
    description?: string;
    image?: string;
    icons?: string;
    noIndex?: boolean;
}

export function constructMetadata({
    title = "ONG JAD - Jeunes Entrepreneurs en Action pour le Développement",
    description = "L'Organisation non Gouvernementale Jeunes Entrepreneurs en Action pour le Développement à pour but d'aider ceux qui en ont le plus besoin grâce à des actions concrètes et durables.",
    image = "/images/About.jpg",
    icons = "/favicon.ico",
    noIndex = false,
}: SEOProps = {}): Metadata {
    return {
        title,
        description,
        openGraph: {
            title,
            description,
            images: [
                {
                    url: image,
                },
            ],
        },
        twitter: {
            card: "summary_large_image",
            title,
            description,
            images: [image],
            creator: "@ongjad",
        },
        icons,
        metadataBase: new URL('https://ongjad.org'), // Replace with actual domain
        ...(noIndex && {
            robots: {
                index: false,
                follow: false,
            },
        }),
    };
}
