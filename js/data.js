const SITE = {
  chairmanYear: "2023–2024",
  chairmanName: "Abdifatah Mohamed Ismail",
  term: "21 Aug 2023 – 23 Aug 2024",
};

// The navbar links: the short names in the lilac capsule.
const NAV_LINKS = [
  { label: "Message",  href: "#message" },
  { label: "Team",     href: "#team" },
  { label: "Wins",     href: "#achievements" },
  { label: "Calendar", href: "#timeline" },
  { label: "Members",  href: "#members" },
];
// Your message. "opening" is shown large; "paragraphs" is the rest, one string per paragraph.
const MESSAGE = {
  opening: "If I could go back in time and experience one chapter of my boarding life all over again, without hesitation, I would choose the days I spent with Scientific Life.",
  paragraphs: [
    "When I first became the Chairman of the Science Club, I had many dreams for this club. I wanted us to achieve something different, something meaningful, and something that future generations would remember. But what I never imagined was how much this journey would mean to me personally, and how much it will remain in my heart forever.",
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
  ict:         { name: "ICT",         icon: "monitor", image: "media/icons/ict.png",   job: "Ran the club online and prepared all the slides, videos and posts." },
  exams:       { name: "Exams",       icon: "file",      job: "Wrote and marked every competition exam." },
  finance:     { name: "Finance",     icon: "coins",   image: "media/icons/finance.png",   job: "Kept the budget for prizes for the events and sessions of the club." },
  experiments: { name: "Experiments", icon: "flask",  image: "media/icons/experiments.png",   job: "Prepared the lab and the live experiments presented in front of the whole school." },
};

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
// ---------- Achievements ----------
const ACHIEVEMENTS = {
  main: {
    title: "Best Club",
    date: "26 March 2024",
    text: "Named Best Club of the Year: one of the seven Best Club titles in the club's history.",
  },
  others: [
    { icon: "star_shine",        tag: "First ever",    title: "The first Science Exhibition Day & Night",
      text: "Planned since 2020 and held for the first time on 21 February 2024: a day of challenges and a night of experiments and awards." },
    { icon: "workspace_premium", tag: "New tradition", title: "Nobel Prize crowned on stage",
      text: "The Scientist of the Year used to be announced at a club session. From this year, the trophy is presented at Exhibition Night." },
    { icon: "woman",             tag: "First ever",    title: "First female Scientist of the Year",
      text: "For the first time, a girl won the Nobel Prize, the club's biggest competition." },
    { icon: "movie",             tag: "On location",   title: "Two documentaries",
      text: "Filmed in December 2023: at the WHO centre in Hargeisa on 18 December, and at Pharo Construction on 27 December." },
  ],
};

// ---------- Goals ----------
// status must be one of: "done", "part", "next"
const GOALS = [
  { status: "done", title: "Hold the first Science Exhibition Day",
    text: "The club had planned it since 2020. This year it finally happened, day and night." },
  { status: "done", title: "Your second goal, in one line",
    text: "A sentence or two on what you did about it." },
  { status: "part", title: "Your third goal, in one line",
    text: "What got done, and what is still left." },
  { status: "next", title: "Your fourth goal, in one line",
    text: "What you would like the next Chairman to pick up." },
];

// The words shown for each status
const STATUS_LABELS = {
  done: "Achieved",
  part: "Partly done",
  next: "For the next team",
};
// What the club did. "kind" is Compete, Care or Share (used by the filter buttons).
// "icon" is the name of a Google icon: find more at fonts.google.com/icons
const ACTIVITIES = [
  { name: "Exhibition Day & Night",    kind: "Share",   icon: "star_shine",       text: "Challenges by day, experiments and awards by night." },
  { name: "Nobel Prize",               kind: "Compete", icon: "trophy",           text: "Five stages, from an invention to a documentary." },
  { name: "Master of Genius",          kind: "Compete", icon: "psychology",       text: "Four rounds in biology, chemistry, physics or maths." },
  { name: "Science Supervision Award", kind: "Compete", icon: "planet",           text: "A space-themed physics and maths challenge." },
  { name: "Doctor of the Season",      kind: "Care",    icon: "stethoscope",      text: "Six stages, with a lesson from the clinic doctor." },
  { name: "Anti-Cholesterol Day",      kind: "Care",    icon: "cardiology",       text: "Health checks and advice for the whole school." },
  { name: "First Aid on Olympic Day",  kind: "Care",    icon: "medical_services", text: "Members on duty for every injury on sports day." },
  { name: "Two documentaries",         kind: "Share",   icon: "movie",            text: "Filmed at the WHO centre and Pharo Construction." },
];


// The year in dates. "month" counts from 0: 0 = Aug 2023, 1 = Sep … 12 = Aug 2024.
// "big: true" makes that month's tile purple.
const MONTHS = ["Aug 2023", "Sep", "Oct", "Nov", "Dec", "Jan 2024", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug 2024"];

const DATES = [
  { day: 21, month: 0,  title: "Announced as the new Chairman", big: true },
  { day: 4,  month: 2,  title: "Orientation for the new Form students" },
  { day: 16, month: 3,  title: "The first academic session" },
  { day: 25, month: 3,  title: "New members joined" },
  { day: 18, month: 4,  title: "Documentary at the WHO centre, Hargeisa" },
  { day: 27, month: 4,  title: "Documentary at Pharo Construction" },
  { day: 9,  month: 6,  title: "The Junior Session" },
  { day: 21, month: 6,  title: "The first Exhibition Day & Night", big: true },
  { day: 29, month: 6,  title: "The Form 4 farewell" },
  { day: 26, month: 7,  title: "Best Club of the Year", big: true },
  { day: 23, month: 12, title: "A new Chairman, and a legacy", big: true },
];


// The members: name, nickname, form and photo.
// Put the photos in media/members/ and write the name exactly as the file is called.
// Leave photo: "" and the member's initials show instead.
const MEMBERS = [
  { name: "Member name", nickname: "Nickname", form: "Form 4", photo: "" },
  { name: "Member name", nickname: "Nickname", form: "Form 4", photo: "" },
  { name: "Member name", nickname: "Nickname", form: "Form 3", photo: "" },
  { name: "Member name", nickname: "Nickname", form: "Form 3", photo: "" },
  { name: "Member name", nickname: "Nickname", form: "Form 2", photo: "" },
  { name: "Member name", nickname: "Nickname", form: "Form 2", photo: "" },
  { name: "Member name", nickname: "Nickname", form: "Form 4", photo: "" },
  { name: "Member name", nickname: "Nickname", form: "Form 4", photo: "" },
  { name: "Member name", nickname: "Nickname", form: "Form 3", photo: "" },
  { name: "Member name", nickname: "Nickname", form: "Form 3", photo: "" },
  { name: "Member name", nickname: "Nickname", form: "Form 2", photo: "" },
  { name: "Member name", nickname: "Nickname", form: "Form 2", photo: "" },
  { name: "Member name", nickname: "Nickname", form: "Form 4", photo: "" },
  { name: "Member name", nickname: "Nickname", form: "Form 4", photo: "" },
  { name: "Member name", nickname: "Nickname", form: "Form 3", photo: "" },
  { name: "Member name", nickname: "Nickname", form: "Form 3", photo: "" },
  { name: "Member name", nickname: "Nickname", form: "Form 2", photo: "" },
  { name: "Member name", nickname: "Nickname", form: "Form 2", photo: "" },
];