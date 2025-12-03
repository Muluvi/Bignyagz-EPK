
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
        headliners: 'ft. Lizwi, Frigid Armadillo, Deep Narratives',
        dateAndVenue: 'Monthly Event • Masshouse',
        imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764276839/IG-6209_tyrsc2.jpg',
        imageHint: 'event crowd silhouette',
    },
    {
        id: 'dlala-thukzin',
        name: 'Dlala Thukzin',
        headliners: 'Gqom pioneer from SA',
        dateAndVenue: 'October 2023 • Winning Post',
        imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764277001/IG-6110_jhcsrg.jpg',
        imageHint: 'stage production lasers',
    },
    {
        id: 'oscar-mbo',
        name: 'Oscar Mbo Live',
        headliners: 'The Ashmed Hour',
        dateAndVenue: 'December 2023 • The Hub',
        imageUrl: 'https://res.cloudinary.com/da5j0zjok/image/upload/v1764276930/IG-6112_sc3wmx.jpg',
        imageHint: 'packed venue concert',
    },
];
