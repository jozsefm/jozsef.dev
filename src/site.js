// Facts about the site that several pages use.
export const site = {
  name: 'jozsef.dev',
  owner: 'József',
  slogan: 'AI that fits the work, and proves it.',
  lead: 'I help enterprises put AI to work safely, one process at a time.',
  // Two or three sentences for the About section. While it is empty the
  // section and the links to it are left out.
  // The whole site speaks as "I".
  bio: "I am a Staff Product Engineer with extensive experience rolling out enterprise AI at Tesco, one of the world’s largest retailers. I have led cross-team initiatives and multiple development teams, moving AI from ambition to secure, working delivery. I help organisations adopt AI that fits the work, and proves it.",
  // If both are empty, the site shows no contact section, no "Book a
  // conversation" button and no Contact link.
  contact: {
    email: 'support@fullcontextdevelopment.com',
    linkedin: 'https://www.linkedin.com/in/jozsef-miskolczy/',
  },
};

export const hasContact = Boolean(site.contact.email || site.contact.linkedin);
