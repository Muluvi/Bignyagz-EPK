
export type AudienceData = {
    country: string;
    countryCode: string;
    listeners: number;
};

export const AUDIENCE_DATA: AudienceData[] = [
    { country: 'Kenya', countryCode: 'ke', listeners: 40 },
    { country: 'USA', countryCode: 'us', listeners: 18 },
    { country: 'Tanzania', countryCode: 'tz', listeners: 15 },
    { country: 'United Kingdom', countryCode: 'gb', listeners: 12 },
    { country: 'Nigeria', countryCode: 'ng', listeners: 10 },
    { country: 'Uganda', countryCode: 'ug', listeners: 5 },
];
