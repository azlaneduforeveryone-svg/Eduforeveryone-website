export const SOCIAL_LINKS = {
  facebook: "https://www.facebook.com/profile.php?id=61577745517090",
  tiktok: "https://www.tiktok.com/@edu.for.everyone",
  instagram: "https://www.instagram.com/eduforeveryonecom/",
  // One channel per subject: see YOUTUBE_CHANNELS.
  youtube: "",
  whatsappChannel: "",
} as const;

// Same order as the Courses links in the footer.
export const YOUTUBE_CHANNELS = [
  { subject: "Accounting", url: "https://www.youtube.com/@eduforeveryoneaccounting" },
  { subject: "Biology", url: "https://www.youtube.com/@EduForEveryoneBiology" },
  { subject: "Maths", url: "https://www.youtube.com/@eduforeveryonemathematics" },
  { subject: "Physics", url: "https://www.youtube.com/@eduforeveryonephysics" },
] as const;
