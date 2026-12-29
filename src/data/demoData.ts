export interface ProgramItem {
  id: string;
  name: string;
  level: string;
  schedule: string;
  summary: string;
}

export interface InstructorItem {
  id: string;
  name: string;
  designation: string;
  bio: string;
  qualifications: string;
  achievements: string;
}

export interface AchievementItem {
  id: string;
  category: "Championship" | "Grading" | "Recognition";
  year: string;
  title: string;
  detail: string;
}

export interface ScheduleItem {
  id: string;
  day: string;
  time: string;
  batch: string;
}

export interface RegistrationItem {
  id: string;
  fullName: string;
  dob: string;
  guardianName: string;
  phone: string;
  email: string;
  program: string;
  experience: string;
  notes: string;
  status: "Pending" | "Approved" | "Rejected";
  submittedAt: string;
}

export interface PlayerItem {
  id: string;
  fullName: string;
  dob: string;
  guardianName: string;
  phone: string;
  email: string;
  program: string;
  belt: string;
  status: "Active" | "Trial" | "On Hold";
  joined: string;
}

export interface DemoSiteState {
  heroEyebrow: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroSubtitle: string;
  introHeading: string;
  introBody: string;
  aboutMission: string;
  aboutValues: string;
  aboutPhilosophy: string;
  aboutHistory: Array<{ year: string; title: string; detail: string }>;
  announcement: {
    category: string;
    dateLabel: string;
    title: string;
    summary: string;
  };
  programs: ProgramItem[];
  instructors: InstructorItem[];
  achievements: AchievementItem[];
  schedules: ScheduleItem[];
  galleryImages: Array<{ id: string; src: string; title: string; caption: string }>;
  galleryVideos: Array<{ id: string; title: string; duration: string; poster: string; summary: string }>;
  contact: {
    ownerName: string;
    phone: string;
    email: string;
    address: string;
    timings: string;
    instagram: string;
    facebook: string;
    youtube: string;
  };
}

export const INITIAL_SITE_STATE: DemoSiteState = {
  heroEyebrow: "Pushkar Karate Academy · Demo 2 Presentation",
  heroTitleLine1: "Discipline",
  heroTitleLine2: "Builds Character.",
  heroSubtitle: "Strength. Respect. Dedication. Structured martial arts training for youth, competitors, and adults.",
  introHeading: "Rooted in Tradition. Built for Modern Mastery.",
  introBody: "Pushkar Karate Academy cultivates composure under pressure, technical precision, and enduring respect. Every session emphasizes authentic karate fundamentals, conditioning, and character development.",
  aboutMission: "[Editable Placeholder] To deliver disciplined, structured karate instruction that nurtures physical strength, mental clarity, and lifelong respect for students of every age group.",
  aboutValues: "Discipline · Respect · Perseverance · Technical Precision",
  aboutPhilosophy: "[Editable Placeholder] Training follows traditional dojo etiquette paired with progressive athletic conditioning—emphasizing stance integrity, kata precision, controlled kumite, and personal accountability.",
  aboutHistory: [
    { year: "[Year Placeholder 01]", title: "Academy Foundation (Editable)", detail: "Replace with verified founding story, dojo establishment details, and lineage affiliations supplied by the academy." },
    { year: "[Year Placeholder 02]", title: "Competitive Program Expansion (Editable)", detail: "Replace with actual tournament participation milestones and federation recognitions." },
    { year: "[Year Placeholder 03]", title: "Modern Dojo & Community Growth (Editable)", detail: "Replace with verified current training facilities, student community milestones, and upcoming initiatives." },
  ],
  announcement: {
    category: "Competition & Dojo Notice · Sample Entry",
    dateLabel: "Sample Date · Upcoming Season",
    title: "District Karate Championship — Team Selection & Kata Rehearsal",
    summary: "[Sample Announcement] This active update view stays concealed until visitors pull the hanging crimson Updates ribbon or click Updates in navigation.",
  },
  programs: [
    { id: "prog-junior", name: "Foundations & Junior Karateka", level: "Beginner · Ages 6–12 (Placeholder)", schedule: "[Schedule Placeholder: Mon / Wed / Fri · 4:30 PM – 5:30 PM]", summary: "Structured introduction to dojo etiquette, balance, coordination, basic blocks, stances, and foundational kata." },
    { id: "prog-kata", name: "Traditional Kata & Belt Progression", level: "All Levels · Kyu to Dan Track (Placeholder)", schedule: "[Schedule Placeholder: Tue / Thu / Sat · 5:30 PM – 6:45 PM]", summary: "Focused study of traditional kata sequences, breathing control, technical precision, and structured belt grading preparation." },
    { id: "prog-kumite", name: "Competitive Kumite & Tournament Squad", level: "Intermediate / Advanced (Placeholder)", schedule: "[Schedule Placeholder: Mon – Sat · 6:45 PM – 8:00 PM]", summary: "Timing, distance management, speed drills, and tournament rule-set sparring preparation under instructor supervision." },
    { id: "prog-adult", name: "Adult Conditioning & Practical Self-Defense", level: "Open Level · Ages 16+ (Placeholder)", schedule: "[Schedule Placeholder: Tue / Thu / Sat · 7:00 AM – 8:00 AM]", summary: "Functional martial arts fitness, mobility, situational awareness, and practical defensive fundamentals for adults." },
  ],
  instructors: [
    { id: "inst-1", name: "[Chief Instructor Name — Placeholder]", designation: "Founder & Chief Instructor (Placeholder)", bio: "[Editable Biography Placeholder] Official instructor biography, years of teaching experience, and lineage details will be added upon client approval.", qualifications: "[Dan Rank & Federation Certification Placeholder]", achievements: "[Verified Coaching & Championship Honors Placeholder]" },
    { id: "inst-2", name: "[Senior Coach Name — Placeholder]", designation: "Senior Kata & Grading Coach (Placeholder)", bio: "[Editable Biography Placeholder] Dedicated to kata refinement, belt examination standards, and foundational stance development.", qualifications: "[Coaching Credential & Belt Grade Placeholder]", achievements: "[Verified State/National Recognition Placeholder]" },
    { id: "inst-3", name: "[Youth Instructor Name — Placeholder]", designation: "Junior Development Instructor (Placeholder)", bio: "[Editable Biography Placeholder] Specializes in youth discipline, coordination drills, and introducing young learners to dojo etiquette.", qualifications: "[Instructor Qualification Placeholder]", achievements: "[Verified Youth Coaching Honors Placeholder]" },
  ],
  achievements: [
    { id: "ach-1", category: "Championship", year: "[Sample Year]", title: "[Sample] District Invitational — Senior Kata Podium Finish", detail: "Clearly identified sample entry illustrating how verified tournament medals and team honors will be displayed." },
    { id: "ach-2", category: "Grading", year: "[Sample Year]", title: "[Sample] Annual Kyu & Dan Belt Grading Examination", detail: "Clearly identified sample entry demonstrating belt advancement announcements and grading milestones." },
    { id: "ach-3", category: "Championship", year: "[Sample Year]", title: "[Sample] Inter-Academy Junior Kumite Recognition", detail: "Clearly identified sample entry ready to be replaced with official Pushkar Karate Academy competition results." },
    { id: "ach-4", category: "Recognition", year: "[Sample Year]", title: "[Sample] Regional Martial Arts Technical Seminar Host", detail: "Clearly identified sample entry highlighting guest sensei clinics and federation workshops." },
  ],
  schedules: [
    { id: "sch-1", day: "Monday / Wednesday / Friday", time: "[4:30 PM – 5:30 PM]", batch: "Foundations & Junior Karateka (Sample)" },
    { id: "sch-2", day: "Tuesday / Thursday / Saturday", time: "[5:30 PM – 6:45 PM]", batch: "Traditional Kata & Belt Progression (Sample)" },
    { id: "sch-3", day: "Monday – Saturday", time: "[6:45 PM – 8:00 PM]", batch: "Competitive Kumite Squad (Sample)" },
    { id: "sch-4", day: "Tuesday / Thursday / Saturday", time: "[7:00 AM – 8:00 AM]", batch: "Adult Conditioning & Self-Defense (Sample)" },
  ],
  galleryImages: [
    { id: "gal-1", src: "/images/hero.jpg", title: "Kata Focus & Stance", caption: "Temporary editorial photography — replace with academy training photo" },
    { id: "gal-2", src: "/images/formation.jpg", title: "Dojo Lineup & Etiquette", caption: "Temporary editorial photography — replace with academy class formation photo" },
    { id: "gal-3", src: "/images/strike.jpg", title: "Technical Precision — Gyaku-Zuki", caption: "Temporary editorial photography — replace with academy sparring/kata photo" },
    { id: "gal-4", src: "/images/gi-belt.jpg", title: "Uniform & Belt Tradition", caption: "Temporary editorial photography — replace with academy grading ceremony photo" },
  ],
  galleryVideos: [
    { id: "vid-1", title: "Academy Introduction Film (Placeholder)", duration: "0:07", poster: "/images/hero.jpg", summary: "Replace /public/video/academy-intro.mp4 with official academy footage." },
    { id: "vid-2", title: "Dojo Training Atmosphere Preview (Placeholder)", duration: "0:07", poster: "/images/strike.jpg", summary: "Demonstrates responsive video gallery playback for future academy reels." },
  ],
  contact: {
    ownerName: "[ACADEMY OWNER NAME — TO BE SUPPLIED]",
    phone: "[CONTACT NUMBER — TO BE SUPPLIED]",
    email: "[OFFICIAL EMAIL — TO BE SUPPLIED]",
    address: "[ACADEMY FULL ADDRESS — TO BE SUPPLIED]",
    timings: "[DOJO VISITING HOURS — TO BE SUPPLIED]",
    instagram: "[INSTAGRAM HANDLE — TO BE SUPPLIED]",
    facebook: "[FACEBOOK PAGE — TO BE SUPPLIED]",
    youtube: "[YOUTUBE CHANNEL — TO BE SUPPLIED]",
  },
};

export const INITIAL_REGISTRATIONS: RegistrationItem[] = [
  { id: "REG-DEMO-101", fullName: "Aarav Sharma (Sample)", dob: "2014-05-12", guardianName: "Rajesh Sharma (Sample)", phone: "+91 90000 00001 (Sample)", email: "sample.parent1@example.test", program: "Foundations & Junior Karateka", experience: "Beginner (No prior training)", notes: "Demo registration record for administrative workflow preview.", status: "Pending", submittedAt: "Demo · Today" },
  { id: "REG-DEMO-102", fullName: "Ananya Verma (Sample)", dob: "2009-09-24", guardianName: "Meera Verma (Sample)", phone: "+91 90000 00002 (Sample)", email: "sample.student2@example.test", program: "Competitive Kumite & Tournament Squad", experience: "Intermediate (Green / Blue Belt)", notes: "Interested in district kata & kumite conditioning.", status: "Pending", submittedAt: "Demo · Yesterday" },
  { id: "REG-DEMO-103", fullName: "Rohan Patel (Sample)", dob: "2001-03-18", guardianName: "N/A (Adult Applicant)", phone: "+91 90000 00003 (Sample)", email: "sample.adult3@example.test", program: "Adult Conditioning & Practical Self-Defense", experience: "Beginner (No prior training)", notes: "Morning batch inquiry.", status: "Approved", submittedAt: "Demo · 3 days ago" },
  { id: "REG-DEMO-104", fullName: "Kabir Singh (Sample)", dob: "2012-11-04", guardianName: "Vikram Singh (Sample)", phone: "+91 90000 00004 (Sample)", email: "sample.parent4@example.test", program: "Traditional Kata & Belt Progression", experience: "Foundational (White / Yellow Belt)", notes: "Schedule conflict resolved in demo.", status: "Rejected", submittedAt: "Demo · 5 days ago" },
];

export const INITIAL_PLAYERS: PlayerItem[] = [
  { id: "PKA-S01", fullName: "Rohan Patel (Sample)", dob: "2001-03-18", guardianName: "Self (Adult)", phone: "+91 90000 00003 (Sample)", email: "sample.adult3@example.test", program: "Adult Conditioning & Practical Self-Defense", belt: "White Belt (Sample)", status: "Active", joined: "Sample Term · 2026" },
  { id: "PKA-S02", fullName: "Diya Nair (Sample)", dob: "2011-07-09", guardianName: "Suresh Nair (Sample)", phone: "+91 90000 00005 (Sample)", email: "sample.player2@example.test", program: "Traditional Kata & Belt Progression", belt: "Blue Belt (Sample)", status: "Active", joined: "Sample Term · 2025" },
  { id: "PKA-S03", fullName: "Arjun Mehta (Sample)", dob: "2008-01-22", guardianName: "Priya Mehta (Sample)", phone: "+91 90000 00006 (Sample)", email: "sample.player3@example.test", program: "Competitive Kumite & Tournament Squad", belt: "Brown Belt (Sample)", status: "Active", joined: "Sample Term · 2024" },
  { id: "PKA-S04", fullName: "Ishaan Gupta (Sample)", dob: "2015-04-30", guardianName: "Neha Gupta (Sample)", phone: "+91 90000 00007 (Sample)", email: "sample.player4@example.test", program: "Foundations & Junior Karateka", belt: "Yellow Belt (Sample)", status: "Trial", joined: "Sample Term · 2026" },
];
