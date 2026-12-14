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
// The Chairlady
const CHAIRLADY = {
  name: "Majda Abdirahim Salah",
  photo: "media/heads/Majda.JPG",
  text: "Led the club alongside me, and led the girls' side of every department. Also she took a big role in the preparation of the exhibition day and a better connection between the members.",
};

// The five departments: what each one did, and its icon
const DEPARTMENTS = {
  heads:       { name: "Heads",       icon: "users",     job: "Led all the heads of department and kept every department working together." },
  sessions:    { name: "Sessions",    icon: "megaphone", job: "Planned and hosted the club sessions." },
  ict:         { name: "ICT",         icon: "monitor",   job: "Ran the club online, prepared all the slides, videos and posts for the club." },
  exams:       { name: "Exams",       icon: "file",      job: "Wrote and marked every competition exam." },
  finance:     { name: "Finance",     icon: "coins",     job: "Kept the budget for prizes for the events and sessions of the club." },
  experiments: { name: "Experiments", icon: "flask",     job: "Prepared the lab and the live experiments which is presented infront of the whole school." },
};

// The ten heads. "dept" must match a key in DEPARTMENTS above.
// "photo" stays empty ("") until you add the file, e.g. "media/heads/ahmed.jpg".
const HEADS = {
  boys: [
    { dept: "heads",    name: "Abdiaziz Abdirahman", photo: "media/heads/YARYARO.jpg" },
    { dept: "sessions",    name: "Guleid Mohamed Ibrahim", photo: "media/heads/kante.jpg" },
    { dept: "ict",         name: "Mohamed Abdulrahman Nour", photo: "media/heads/Nour.jpg" },
    { dept: "exams",       name: "Suhayb Mubarik Adam", photo: "media/heads/Suhayb.jpg" },
    { dept: "finance",     name: "Marwan Omer Hazzan", photo: "media/heads/Marwan.jpg" },
    { dept: "experiments", name: "Abdiaziz Mohamed", photo: "media/heads/Pipo.JPG" },
  ],
  girls: [
    { dept: "sessions",    name: "Hafsa Ahmed Abdillahi", photo: "media/heads/HAFZA.JPG" },
    { dept: "ict",         name: "Idil Abdirahman Bulale", photo: "media/heads/idil.JPG" },
    { dept: "exams",       name: "Zakiya Osman", photo: "media/heads/Zakiya.JPG" },
    { dept: "finance",     name: "Rahma Hazzan Abdi", photo: "media/heads/Rahma .jpg" },
    { dept: "experiments", name: "Iqbal Mohamed", photo: "media/heads/iqbal.jpg" },
  ],
};