// The site's menu, in one place: the header dropdowns, the phone menu and the footer
// all read from here, so a link only ever needs changing once.

export type MenuItem = { label: string; href: string; line?: string };
export type MenuGroup = { id: "work" | "services" | "studio"; label: string; items: MenuItem[] };

export const WORK: MenuGroup = {
  id: "work",
  label: "Work",
  items: [
    { label: "All films", href: "/work", line: "Everything, newest first" },
    { label: "Weddings", href: "/work#wedding" },
    { label: "Brands", href: "/work#brands" },
    { label: "Film and documentary", href: "/work#film" },
    { label: "Live", href: "/work#live" },
    { label: "Birthdays", href: "/work#birthday" },
    { label: "Burials", href: "/work#burial" },
  ],
};

export const SERVICES: MenuGroup = {
  id: "services",
  label: "Services",
  items: [
    { label: "Wedding films", href: "/weddings", line: "Traditional and white weddings, recap and full film" },
    { label: "Brand and corporate films", href: "/corporate-event-videography", line: "Launches, conferences, year-end and campaign films" },
    { label: "Documentary and short film", href: "/documentary-films", line: "Stories, portraits and commissioned films" },
    { label: "Live events and livestreaming", href: "/live-streaming", line: "Multi-camera coverage, streamed as it happens" },
    { label: "Birthday films", href: "/birthday-videography", line: "Milestone birthdays, from the entrance to the last dance" },
    { label: "Burial and memorial films", href: "/burial-videography", line: "Services, processions and tributes, filmed with care" },
    { label: "Sound design and mixing", href: "/sound", line: "Custom mixes, music edits and audio post for any film" },
    { label: "Social content", href: "/enquire?type=other", line: "Vertical edits and reels, delivered the same week" },
  ],
};

export const STUDIO: MenuGroup = {
  id: "studio",
  label: "Studio",
  items: [
    { label: "About Tru Studio", href: "/studio", line: "Our story and how we see film" },
    { label: "The crew", href: "/studio#crew", line: "The people behind the camera and the desk" },
    { label: "How we work", href: "/studio#how", line: "From enquiry to your finished film" },
    { label: "Reviews", href: "/studio#reviews", line: "What clients and planners say" },
    { label: "Questions", href: "/studio#questions", line: "Travel, delivery and booking" },
    { label: "Contact", href: "/enquire", line: "WhatsApp, email and Instagram" },
  ],
};

export const GROUPS: MenuGroup[] = [WORK, SERVICES, STUDIO];

export type Current = "home" | "work" | "services" | "sound" | "studio";
