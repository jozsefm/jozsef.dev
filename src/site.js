// Facts about the site that several pages use.
export const site = {
  name: 'jozsef.dev',
  owner: 'József',
  slogan: 'AI that fits the work, and proves it.',
  lead: 'I help enterprises put AI to work safely, one process at a time.',
  // Two or three sentences for the About section. While it is empty the
  // section and the links to it are left out.
  bio: '',
  // If both are empty, the site shows no contact section, no "Book a
  // conversation" button and no Contact link.
  contact: {
    email: 'support@fullcontextdevelopment.com',
    linkedin: 'https://www.linkedin.com/in/jozsef-miskolczy/',
  },
};

export const hasContact = Boolean(site.contact.email || site.contact.linkedin);
