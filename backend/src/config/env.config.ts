import dotenv from 'dotenv';

dotenv.config();

interface EnvConfig {
  PORT: number;
  OPENAI_API_KEY: string;
  NODE_ENV: string;
}

const getEnvVar = (key: string, defaultValue?: string): string => {
  const value = process.env[key] || defaultValue;
  if (!value) {
    throw new Error(`Environment variable ${key} is not defined`);
  }
  return value;
};

export const envConfig: EnvConfig = {
  PORT: parseInt(getEnvVar('PORT', '3001'), 10),
  OPENAI_API_KEY: getEnvVar('OPENAI_API_KEY'),
  NODE_ENV: getEnvVar('NODE_ENV', 'development'),
};

