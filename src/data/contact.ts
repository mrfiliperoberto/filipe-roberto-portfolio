import type { Locale } from '../i18n/config';
import { useTranslations } from '../i18n/ui';

/**
 * Contact channels, in display order. Each one is a direct link: the site has no form,
 * so nothing is sent through a third-party service.
 * Addresses live here; labels, button text and the WhatsApp message are translated in
 * src/i18n/ui.ts.
 */
export interface ContactChannel {
  /** Short name of the channel, shown as a label. */
  label: string;
  /** What the visitor sees: the address, number or handle. */
  value: string;
  /** Button text: what the link does. */
  action: string;
  /** Where the link goes. */
  href: string;
  /** Opens in a new tab (external sites, not mailto:). */
  external?: boolean;
}

const email = 'eufiliperoberto@gmail.com';
const whatsappNumber = '5575991724231'; // country + area code + number, digits only
const githubUser = 'mrfiliperoberto';

/** The channels with their text in one language. */
export function getContactChannels(locale: Locale): readonly ContactChannel[] {
  const t = useTranslations(locale);
  return [
    {
      label: t('contact.email.label'),
      action: t('contact.email.action'),
      value: email,
      href: `mailto:${email}`,
    },
    {
      label: t('contact.whatsapp.label'),
      action: t('contact.whatsapp.action'),
      value: '+55 75 99172-4231',
      href: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(t('contact.whatsapp.message'))}`,
      external: true,
    },
    {
      label: t('contact.github.label'),
      action: t('contact.github.action'),
      value: `@${githubUser}`,
      href: `https://github.com/${githubUser}`,
      external: true,
    },
  ];
}

/** The e-mail address on its own, for the copy button. */
export const contactEmail = email;

/** Profile pages elsewhere, for structured data (sameAs). */
export const profileUrls = [`https://github.com/${githubUser}`];
