export const CONTACT_EMAIL = 'krhrishabh14@gmail.com';

// Stopgap until submissions are stored: the visitor sends the form from their own email app.
export const buildMailto = (subject: string, fields: [label: string, value: string][]) =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    fields.map(([label, value]) => `${label}: ${value.trim() || '-'}`).join('\r\n'),
  )}`;
