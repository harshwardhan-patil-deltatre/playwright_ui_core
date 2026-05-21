export type EnvName = 'uat';

const BASE_URLS: Record<EnvName, string> = {
    uat: 'https://uat-www.olympics.com/en/'
};

export function getBaseUrl(env: EnvName): string {
    const baseUrl = BASE_URLS[env];

    if(!baseUrl) {
        throw new Error(`Base URL not found for environment: ${env}`);
    }

    return baseUrl;
}