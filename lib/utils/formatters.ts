export type CurrencyUnit = 'USD' | 'INR';

/**
 * Sample illustrative conversion multiplier (1 USD unit = 84 INR unit equivalent for display toggle).
 * Used strictly for the interactive illustrative sample dashboards.
 */
const INR_CONVERSION = 0.84; // USD $K -> INR ₹ Lakhs (approx 1K USD ~ 0.84 Lakhs INR)

export function formatSampleCurrency(
  valueInUsdK: number,
  unit: CurrencyUnit,
  options?: { compact?: boolean; signed?: boolean }
): string {
  const { compact = false, signed = false } = options ?? {};
  const scaled = unit === 'USD' ? valueInUsdK : valueInUsdK * INR_CONVERSION;
  const abs = Math.abs(scaled);
  const sign = scaled < 0 ? '-' : signed && scaled > 0 ? '+' : '';

  if (unit === 'USD') {
    if (compact && abs >= 1000) {
      return `${sign}$${(abs / 1000).toFixed(2)}M`;
    }
    return `${sign}$${abs.toLocaleString('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })}K`;
  }

  if (compact && abs >= 100) {
    return `${sign}₹${(abs / 100).toFixed(2)}Cr`;
  }
  return `${sign}₹${abs.toLocaleString('en-IN', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  })}L`;
}

export function formatSignedPercent(value: number): string {
  const sign = value > 0 ? '+' : '';
  return `${sign}${value.toFixed(1)}%`;
}

export function unitLabel(unit: CurrencyUnit): string {
  return unit === 'USD' ? 'USD ($K)' : 'INR (₹ Lakhs)';
}
