/** Public company contact details used across pages and structured data. */
const email = 'support@hiresort.ai';
const phone = '+91 8789733414';

export const companyContact = {
  email,
  phone,
  emailHref: `mailto:${email}`,
  phoneHref: `tel:${phone.replace(/\s/g, '')}`,
} as const;
