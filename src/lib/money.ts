export function formatUsd(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value)
}

export const FREE_SHIPPING_THRESHOLD = 50
export const STANDARD_SHIPPING = 5.99

export const PROMO_CODES: Record<string, { label: string; percent: number }> = {
  PAWS10: { label: 'PAWS10 — 10% off', percent: 10 },
  HOLIDAY15: { label: 'HOLIDAY15 — 15% off', percent: 15 },
}
