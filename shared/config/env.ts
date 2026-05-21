import type { EnvName } from './urls';

const allowedEnvs: EnvName[] = ['uat'];

export function getEnv(): EnvName {
    const testEnv = (process.env.TEST_ENV || 'uat').toLowerCase().trim();
    if(!allowedEnvs.includes(testEnv as EnvName)){
        throw new Error(`Invalid environment: ${testEnv}`);
    }
    return testEnv as EnvName;
}