/**
 * Contact channels, in display order. Each one is a direct link: the site has no form,
 * so nothing is sent through a third-party service.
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
const whatsappMessage = 'Olá, Filipe! Vi seu portfólio e quero conversar sobre um projeto.';
const githubUser = 'mrfiliperoberto';

export const contactChannels: readonly ContactChannel[] = [
  {
    label: 'E-mail',
    action: 'Enviar e-mail',
    value: email,
    href: `mailto:${email}`,
  },
  {
    label: 'WhatsApp',
    action: 'Chamar no WhatsApp',
    value: '+55 75 99172-4231',
    href: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
    external: true,
  },
  {
    label: 'GitHub',
    action: 'Ver GitHub',
    value: `@${githubUser}`,
    href: `https://github.com/${githubUser}`,
    external: true,
  },
];

/** The e-mail address on its own, for the copy button. */
export const contactEmail = email;
