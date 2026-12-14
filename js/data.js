const SITE = {
  chairmanYear: "2023–2024",
  chairmanName: "Abdifatah Mohamed Ismail",
  term: "21 Aug 2023 – 23 Aug 2024",
};

// The navbar links, in the same order as the chapters on the page.
const NAV_LINKS = [
  { label: "Message",      href: "#message",      icon: "user" },
  { label: "Team",         href: "#team",         icon: "users" },
  { label: "Achievements", href: "#achievements", icon: "trophy" },
  { label: "Goals",        href: "#goals",        icon: "flag" },
  { label: "Activities",   href: "#activities",   icon: "flask" },
  { label: "Timeline",     href: "#timeline",     icon: "calendar" },
  { label: "Members",      href: "#members",      icon: "cap" },
  { label: "Gallery",      href: "#gallery",      icon: "image" },
];
// The four highlights under the opening section.
const GLANCE = [
  { big: "Best Club", small: "Named 26 March 2024",       icon: "trophy",  gold: true },
  { big: "1st",       small: "Science Exhibition Day",    icon: "sparkle" },
  { big: "2",         small: "Documentaries on location", icon: "video" },
  { big: "10",        small: "Heads of department",       icon: "users" },
];
// Your message. "opening" is shown large; "paragraphs" is the rest, one string per paragraph.
const MESSAGE = {
  opening: "Your opening lines go here: the one or two sentences you most want every visitor to read.",
  paragraphs: [
    "Paragraph one. Tell the story of the year in your own words: how it started and what you wanted to change.",
    "Paragraph two. The moments you will never forget, like the night of the first Exhibition or the day we were named Best Club.",
    "Paragraph three. The people you want to thank: the heads, the members, the teachers and everyone behind the scenes.",
    "Final paragraph. What you hope the next Chairman and the members carry on after you.",
  ],
};