// Facts about the site that do not change with the language. The words,
// including the slogan and the bio, are in src/i18n.
export const site = {
  name: 'jozsef.dev',
  owner: 'József',
  // If both are empty, the site shows no contact section, no "Book a
  // conversation" button and no Contact link.
  contact: {
    email: 'support@fullcontextdevelopment.com',
    linkedin: 'https://www.linkedin.com/in/jozsef-miskolczy/',
  },
};

export const hasContact = Boolean(site.contact.email || site.contact.linkedin);
