export const PHONE_REGEX = /^[0-9]{10}$/;
export const PINCODE_REGEX = /^[0-9]{6}$/;
export const EMAIL_REGEX = /^[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$/i;

export function sanitizeDigits(value: string, maxLength?: number): string {
  const cleaned = value.replace(/[^0-9]/g, '');
  return typeof maxLength === 'number' ? cleaned.slice(0, maxLength) : cleaned;
}

export function formatInr(amount: number): string {
  return `₹${Number(amount || 0).toLocaleString('en-IN')}`;
}

export function formatInrWithSlash(amount: number): string {
  return `${formatInr(amount)}/-`;
}
