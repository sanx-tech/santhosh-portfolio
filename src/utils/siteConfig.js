// ============================================================
// SITE CONFIG — fill these in with your own values.
// Nothing fake is shipped here: anything not present on the
// resume is left as a clearly-marked placeholder for you to add.
// ============================================================

export const siteConfig = {
  name: "Santhosh B",
  initials: "SB",
  role: "Engineer",
  email: "santhosh.ece.my@gmail.com",
  phone: "+91 63699 66206",
  location: "Mannargudi, Tamil Nadu, India",

  github: { username: "sanx-tech", url: "https://github.com/sanx-tech" },
  linkedin: "https://www.linkedin.com/in/santhosh-b-44007b325",

  resumeFile: `${import.meta.env.BASE_URL}Santhosh_B_Resume.pdf`,

  // EmailJS — create a free account at emailjs.com, then paste your IDs below.
  // The contact form falls back to a "mailto:" link until these are set.
  emailjs: {
    serviceId: "YOUR_EMAILJS_SERVICE_ID",
    templateId: "YOUR_EMAILJS_TEMPLATE_ID",
    publicKey: "YOUR_EMAILJS_PUBLIC_KEY",
  },
};
