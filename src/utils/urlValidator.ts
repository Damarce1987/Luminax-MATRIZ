const OFFICIAL_DOMAIN = "luminaofsol.com";

export function isValidLuminaUrl(url: string): boolean {
  try {
    const parsedUrl = new URL(url);
    // Permite el dominio principal, subdominios (como bot.), www, CoinMarketCap y workers de Cloudflare autorizados
    return parsedUrl.hostname === OFFICIAL_DOMAIN || 
           parsedUrl.hostname === `www.${OFFICIAL_DOMAIN}` || 
           parsedUrl.hostname.endsWith(`.${OFFICIAL_DOMAIN}`) ||
           parsedUrl.hostname === 'bot.jhoanacabana16.workers.dev' ||
           parsedUrl.hostname.endsWith('.workers.dev') ||
           parsedUrl.hostname === 'coinmarketcap.com' ||
           parsedUrl.hostname.endsWith('.coinmarketcap.com');
  } catch (e) {
    return false;
  }
}

