// Single place to configure links. Empty string = link is hidden (nothing is invented).
export const siteConfig = {
  name: "Kavya Sakthivel",
  initials: "ks",
  location: "Chennai, India",
  email: "kavyasakthivel2006@gmail.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  // Put your PDF at /public/resume.pdf (keep it under 10 MB)
  // GitHub Pages serves this project under the /portfolio base path.
  resumePath: process.env.NEXT_PUBLIC_RESUME_PATH || "/portfolio/resume.pdf",
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
  github: process.env.NEXT_PUBLIC_GITHUB_URL || "",
  researchDoc: process.env.NEXT_PUBLIC_RESEARCH_DOC || "",
};
