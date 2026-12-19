// Dev team, taken from the git contributors of this repository.
// A member without a public email (GitHub noreply only) has `email: null`.
export const TEAM_MEMBERS = [
  {
    id: "ahmed-medhat",
    name: "Ahmed Medhat",
    email: "ahmed.medhat1407@gmail.com",
    github: "AhmedMedhat77",
  },
  {
    id: "radwa-ahmed",
    name: "Radwa Ahmed",
    email: null,
    github: "RadwaAhmed4869",
  },
  {
    id: "thoraya-rabea",
    name: "Thoraya Rabea",
    email: "thorayarabea@gmail.com",
    github: null,
  },
  {
    id: "abdelhamed-mohamed",
    name: "Abdelhamed Mohamed",
    email: "abdelhamedelkholy59@gmail.com",
    github: null,
  },
  {
    id: "fatma-osama",
    name: "Fatma Osama",
    email: "fatmaosama0114@gmail.com",
    github: "Fatma55Osama",
  },
  {
    id: "abdelrahman-ahmed",
    name: "Abdelrahman Ahmed",
    email: "abdelrahman.abdelgawad571@gmail.com",
    github: "AbdelrahmanAbdelgawad97",
  },
] as const;

export type TeamMember = (typeof TEAM_MEMBERS)[number];

// Messages from the contact form go to the project maintainer.
export const TEAM_CONTACT_EMAIL = TEAM_MEMBERS[0].email;

export const PROJECT_REPO_URL = "https://github.com/AhmedMedhat77/rose-app";
