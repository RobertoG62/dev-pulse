import axios from 'axios';

export interface CryptoPrice {
  bitcoin: number;
  ethereum: number;
  btcChange24h: number;
  ethChange24h: number;
}

export async function fetchCryptoPrices(): Promise<CryptoPrice> {
  try {
    const response = await axios.get(
      'https://api.coingecko.com/api/v3/simple/price',
      {
        params: {
          ids: 'bitcoin,ethereum',
          vs_currencies: 'usd',
          include_24hr_change: true
        },
        timeout: 10000
      }
    );

    return {
      bitcoin: response.data.bitcoin.usd,
      ethereum: response.data.ethereum.usd,
      btcChange24h: response.data.bitcoin.usd_24h_change || 0,
      ethChange24h: response.data.ethereum.usd_24h_change || 0
    };
  } catch (error) {
    throw new Error('Failed to fetch crypto prices');
  }
}

export function formatPrice(price: number): string {
  return price.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}

export function formatChange(change: number): string {
  const sign = change >= 0 ? '+' : '';
  return `${sign}${change.toFixed(2)}%`;
}
