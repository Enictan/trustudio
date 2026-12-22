// The talent pool sign-up (thetrustudio.com/careers/join). The lists match the dashboard's (lib/talent.ts there).

export const TALENT_ROLES = [
  { id: "videographer", label: "Videographer" },
  { id: "photographer", label: "Photographer" },
  { id: "editor", label: "Editor" },
  { id: "drone", label: "Drone" },
  { id: "sound", label: "Sound" },
  { id: "lighting", label: "Lighting" },
  { id: "runner", label: "Runner or driver" },
  { id: "other", label: "Other" },
] as const;

export const NG_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno", "Cross River", "Delta",
  "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT Abuja", "Gombe", "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi",
  "Kogi", "Kwara", "Lagos", "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto",
  "Taraba", "Yobe", "Zamfara",
] as const;

export const EXPERIENCE = [
  { id: "starting", label: "Starting out" },
  { id: "mid", label: "2–5 years" },
  { id: "senior", label: "5+ years" },
] as const;

export const TRAVEL = [
  { id: "yes", label: "Yes" },
  { id: "nearby", label: "Nearby states only" },
  { id: "no", label: "No" },
] as const;
