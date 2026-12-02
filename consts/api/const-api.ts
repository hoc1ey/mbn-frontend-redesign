export const API_PRODUCTION_URL = "https://api.mbnecuador.com";

export const API_DEVELOPMENT_URL = "http://localhost:3000";

const configuredApiUrl = process.env.API_URL?.trim();

export const API_URL = (configuredApiUrl || API_PRODUCTION_URL).replace(/\/+$/, "");
