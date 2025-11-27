export type CuratedEvent = {
    id: string;
    name: string;
    headliners: string;
    dateAndVenue: string;
    imageUrl: string;
    imageHint: string;
};

export const CURATED_EVENTS: CuratedEvent[] = [
    {
        id: 'viringo',
        name: 'Viringo',
        headliners: 'Themba, Themba & more',
        dateAndVenue: 'August 2023 • The Alchemist',
        imageUrl: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?q=80&w=600&h=400',
        imageHint: 'event crowd silhouette',
    },
    {
        id: 'dlala-thukzin',
        name: 'Dlala Thukzin',
        headliners: 'iGqom pioneer from SA',
        dateAndVenue: 'October 2023 • Winning Post',
        imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=600&h=400',
        imageHint: 'stage production lasers',
    },
    {
        id: 'oscar-mbo',
        name: 'Oscar Mbo Live',
        headliners: 'The Ashmed Hour',
        dateAndVenue: 'December 2023 • The Hub',
        imageUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600&h=400',
        imageHint: 'packed venue concert',
    },
];
