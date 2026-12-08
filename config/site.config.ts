export const SITE_CONFIG = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || 'Epoxy Master Academy Assam',
  shortMark: 'EA',
  tagline: 'The Most Trusted Epoxy Training Academy In India',
  courseTagline: 'The most trusted epoxy training academy',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '910000000000',
  whatsappMessage: "I'm interested in the course",
  get whatsappUrl() {
    return `https://wa.me/${this.whatsappNumber}?text=${encodeURIComponent(this.whatsappMessage)}`;
  },
  phone: process.env.NEXT_PUBLIC_PHONE || '+00 00000 00000',
  email: process.env.NEXT_PUBLIC_EMAIL || 'you@example.com',
  address: process.env.NEXT_PUBLIC_ADDRESS || 'Your address line, City, State, PIN',
  shopUrl: 'https://epoxymasterindia.com/products',
  recaptchaSiteKey: process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || '',
} as const;
