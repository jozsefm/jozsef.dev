// Facts about the site that several pages use.
export const site = {
  name: 'jozsef.dev',
  owner: 'József',
  slogan: 'AI that fits the work, and proves it.',
  lead: 'I help enterprises put AI to work safely, one process at a time.',
  // Contact details are not decided yet. While both are empty, the site shows
  // no contact section, no "Book a conversation" button and no Contact link.
  contact: {
    email: '',
    linkedin: '',
  },
};

export const hasContact = Boolean(site.contact.email || site.contact.linkedin);
