import type { FilmCategory } from "@/lib/content";
import type { QA } from "@/components/Sections";

// A page for each kind of work besides weddings (/weddings has its own), written for people searching for it.
// A page is offered to Google only once the dashboard has a published film in its category, so none is ever thin.

export type Service = { slug: string; category: FilmCategory; /** For Google. */ title: string; description: string; /** On the page. */ eyebrow: string; heading: string; lead: string; /** Null = a published film's still, or plain dark until there is one. */ img: string | null; alt: string; covers: [string, string][]; questions: QA[]; whatsapp: string };

const BOOK: QA = { q: "How do we book?", a: "Send an enquiry and we reply on WhatsApp within a working day. Once you accept your proposal and contract, a deposit holds the date." };
const TRAVEL: QA = { q: "Do you film outside Lagos?", a: "Yes. We're based in Lagos and film across Nigeria and abroad. Travel and accommodation are added to your proposal." };
const WHEN: QA = { q: "When will we get the films?", a: "Your proposal confirms the delivery dates before you book. Finished films arrive on your own private page." };

export const SERVICE_PAGES: Service[] = [
  {
    slug: "corporate-event-videography", category: "brands", title: "Corporate Event Videography & Brand Films in Lagos",
    description: "Corporate event videography and brand films by Tru Studio, Lagos: product launches, conferences, end-of-year events and campaign films, filmed and edited in-house.",
    eyebrow: "Brand and corporate films in Lagos", heading: "Your brand, on film.", lead: "Launches, conferences, end-of-year events and campaign films, filmed, edited and mixed by one studio.", img: "/stills/s38.jpg", alt: "Event styling at a brand launch",
    covers: [["Product launches", "The room, the reveal and the reactions, cut into a film you can post while people are still talking about it."], ["Conferences and summits", "Talks and panels recorded with clear sound, with a recap film of the whole event."], ["End-of-year events and awards", "The arrivals, the awards and the party, in a film your team will want to share."], ["Campaign and brand films", "Planned with you from the idea to the final cut, with upright versions for social media."]],
    questions: [{ q: "Can you film and livestream the same event?", a: "Yes. We can record for your film and stream the event live on the same day. Tell us both when you enquire." }, { q: "Do you make short versions for social media?", a: "Yes. Tell us where you'll post, and we'll agree the lengths and shapes in your proposal." }, TRAVEL, WHEN, BOOK], whatsapp: "Hi Tru Studio, I'd like to talk about a corporate event or brand film.",
  },
  {
    slug: "live-streaming", category: "live", title: "Event Live Streaming in Lagos, Nigeria",
    description: "Multi-camera live streaming in Lagos and across Nigeria by Tru Studio: weddings, conferences, services and concerts streamed as they happen, with clean sound.",
    eyebrow: "Live events and livestreaming in Lagos", heading: "There, from anywhere.", lead: "Multi-camera coverage, streamed as it happens, for the people who couldn't be in the room.", img: "/stills/s20.jpg", alt: "A guest filming on her phone",
    covers: [["Weddings and family events", "Family abroad watch the day as it unfolds, not a week later."], ["Conferences and corporate events", "Talks and panels for staff, partners and customers wherever they are."], ["Church services and memorials", "A calm, steady stream with voices that can be heard clearly."], ["Concerts and shows", "Several cameras, switched live, with a clean mix from the desk and the room."]],
    questions: [{ q: "Where can people watch?", a: "Tell us where your guests are most comfortable watching, and we'll agree the platform and set up the link before the day." }, { q: "What about the internet at the venue?", a: "We talk through the venue's connection with you beforehand, so there's a plan before the day." }, TRAVEL, BOOK], whatsapp: "Hi Tru Studio, I'd like to livestream an event.",
  },
  {
    slug: "documentary-films", category: "film", title: "Documentary & Short Film Production in Lagos",
    description: "Documentary and short film production by Tru Studio, Lagos: portraits, true stories and commissioned films, from the first conversation to the final sound mix.",
    eyebrow: "Documentary and short film in Lagos", heading: "Real people, properly told.", lead: "Stories, portraits and commissioned films, made by the same crew from the first conversation to the final mix.", img: "/stills/s35.jpg", alt: "A woman in a plum gele and lace",
    covers: [["Portraits", "One person, their work and why it matters, told in their own words."], ["Documentaries", "Stories about a place, a family, a cause or a company."], ["Short films", "Scripted pieces, filmed and finished in-house."], ["Commissioned films", "Films for organisations with a story to tell and people to move."]],
    questions: [{ q: "We only have an idea. Is that enough?", a: "Yes. Tell us what you want people to feel or do, and we'll help you shape the story before anything is filmed." }, { q: "Can you edit or mix a film we've already shot?", a: "Yes. We edit, clean up dialogue and mix sound for films we didn't shoot as well." }, TRAVEL, WHEN, BOOK], whatsapp: "Hi Tru Studio, I'd like to talk about a documentary or short film.",
  },
  {
    slug: "birthday-videography", category: "birthday", title: "Birthday Videography in Lagos, Nigeria",
    description: "Birthday films by Tru Studio, Lagos: milestone birthdays filmed from getting ready to the last dance, with a music mix made for the day.",
    eyebrow: "Birthday films in Lagos", heading: "A birthday worth replaying.", lead: "Milestone birthdays, filmed from getting ready to the last dance, with music made for the day.", img: "/stills/s8.jpg", alt: "A performer singing at a party",
    covers: [["Milestone birthdays", "Thirty, forty, fifty and beyond, with the family and friends who came for it."], ["Your entrance", "Filmed and cut to your song, or to a mix we make for you."], ["Tributes and toasts", "The speeches, with sound clear enough to hear every word."], ["Surprise parties", "Planned quietly with whoever is keeping the secret."]],
    questions: [{ q: "Can you make a mix for the entrance?", a: "Yes. We mix music in-house. You can hear some of our mixes on the Sound page." }, TRAVEL, WHEN, BOOK], whatsapp: "Hi Tru Studio, I'd like a birthday filmed.",
  },
  {
    slug: "burial-videography", category: "burial", title: "Burial & Memorial Videography in Lagos, Nigeria",
    description: "Burial and memorial films by Tru Studio, Lagos: wake-keep, service, procession and reception, filmed quietly and edited with care. Livestream for family abroad.",
    eyebrow: "Burial and memorial films in Lagos", heading: "A life, remembered well.", lead: "The service, the procession and the tributes, filmed quietly and edited with care.", img: null, alt: "",
    covers: [["Wake-keep and service of songs", "The hymns, the tributes and the people who came."], ["Church service and interment", "Filmed from a respectful distance, following your family's wishes."], ["Reception", "The celebration of a full life, and the family together."], ["Family who can't travel", "A livestream, so those abroad can be part of the day."]],
    questions: [{ q: "Our dates are close. Can you still help?", a: "Please message us on WhatsApp and tell us the date. We'll tell you straight away whether we can cover it." }, { q: "Can family abroad watch?", a: "Yes. We can livestream the service as well as film it." }, { q: "Is there anything we should tell you first?", a: "Only what matters to your family: who should be seen, what should stay private, and any part you'd rather we didn't film." }, TRAVEL, BOOK], whatsapp: "Hello Tru Studio, we'd like a burial or memorial filmed.",
  },
];
export const serviceFor = (c: FilmCategory): { href: string } => { const s = SERVICE_PAGES.find((x) => x.category === c); return { href: s ? `/${s.slug}` : "/weddings" }; };
