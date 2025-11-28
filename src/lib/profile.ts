
export type DjInfo = {
    label: string;
    value: string;
};

export const DJ_INFO: DjInfo[] = [
    { label: 'Stage Name', value: 'Big Nyagz' },
    { label: 'Genre', value: 'Afrotech' },
    { label: 'Media Type', value: 'Digital' },
];

export type ReleaseSpotlightItem = {
    title: string;
    releaseDate: string;
};

export const RELEASE_SPOTLIGHT: ReleaseSpotlightItem[] = [
    { title: 'Big Nyagz & Nes Mburu - Hakuna Kulala', releaseDate: 'Out Dec 6th, 2024' },
    { title: 'Big Nyagz & Dj Mura KE - Likizo (5 Songs)', releaseDate: 'Out 2025' },
    { title: 'Big Nyagz & Zippie Nyumu - ID', releaseDate: 'Out 2025' },
    { title: 'Big Nyagz & Tina Ardor - ID', releaseDate: 'Out 2025' },
];

export const NOTABLE_PERFORMANCES: string[] = [
    'VIRINGO by Masshouse Live',
    'DWANA IN THE WILD by Gondwana KE',
    'ADUMA PRESENTS by ADUMA',
    'KALEIDOSCOPE FESTIVAL - Watamu, Kenya',
    'BENEATH THE BAOBABS FESTIVAL - Kilifi, Kenya',
    'GONDWANA x KOMPLEX x MIXMAG by Gondwana and Komplex',
    'SEVEN ISLANDS FESTIVAL - Watamu, Kenya',
    'TEMPO by WeOutside.',
    'KENYA NIGHTS pres• DA MIKE by Kenya Nights',
    'KENYA NIGHTS pres• HIGHGROUND with Nitefreak and Diplo',
];
