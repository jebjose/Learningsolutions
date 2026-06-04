export type CourseStatus = "Published" | "Draft";
export type CourseLevel = 1 | 2 | 3;

export type CourseVideo = {
  id: string;
  title: string;
  duration: string; // e.g. "12:30"
  locked?: boolean;
  videoUrl?: string;
  description?: string;
};

export type CourseSession = {
  id: string;
  title: string;
  date: string; // ISO date
  time: string; // e.g. "6:00 PM IST"
  duration: string; // e.g. "60 min"
  host: string;
  mode: "Live" | "Recorded" | "Q&A";
};

export type MockCourse = {
  id: string;
  title: string;
  level: CourseLevel;
  tutorId?: string;
  instructor: string;
  instructorAvatar: string;
  instructorBio: string;
  instructorCourses: number;
  category: string;
  language: string;
  price: number; // in INR
  isFree: boolean;
  accessDays?: number; // paid courses only
  rating: number;
  reviews: number;
  students: number;
  views: number;
  completion: number;
  revenue: number;
  publishedAt: string;
  updatedAt: string;
  status: CourseStatus;
  thumbnail: string;
  shortDescription: string;
  description: string;
  whatYouLearn: string[];
  videos: CourseVideo[];
  sessions: CourseSession[];
};

export type MockTutor = {
  id: string;
  name: string;
  designation: string;
  email: string;
  phone: string;
  photo: string;
  bio: string;
  experience?: string;
  socials?: { linkedin?: string; twitter?: string; website?: string };
  status: "Active" | "Inactive";
};

export const mockTutors: MockTutor[] = [
  {
    id: "t1",
    name: "Sunu Joseph",
    designation: "Lead Ophthalmic Instructor",
    email: "sunu@academy.com",
    phone: "+91 98200 1111",
    photo: "https://irisacademyonline.com/wp-content/uploads/2023/09/1.png",
    bio: "15+ വർഷത്തെ അനുഭവമുള്ള സീനിയർ ഒഫ്താൽമിക് ടെക്നീഷ്യൻ; ഇന്ത്യയിലുടനീളം 2,000+ വിദ്യാർത്ഥികൾക്ക് പരിശീലനം നൽകി.",
    experience: "15 years",
    socials: { linkedin: "https://linkedin.com/in/rajesh", website: "https://drrajesh.com" },
    status: "Active",
  },
  {
    id: "t2",
    name: "Rajesh Nair",
    designation: "Optical Workshop Specialist",
    email: "rajesh@academy.com",
    phone: "+91 98200 2222",
    photo: "https://irisacademyonline.com/wp-content/uploads/2023/09/1.png",
    bio: "ലെൻസ് എഡ്ജിംഗ്, ഫിറ്റിംഗ്, ഡിസ്പെൻസിംഗ് മേഖലകളിൽ വിദഗ്ധനായ പ്രായോഗിക ട്രെയിനർ.",
    experience: "9 years",
    socials: { linkedin: "https://linkedin.com/in/anita" },
    status: "Active",
  },
  {
    id: "t3",
    name: "Maneesh Kumar",
    designation: "Advanced Lens Specialist",
    email: "maneesh@academy.com",
    phone: "+91 98200 3333",
    photo: "https://irisacademyonline.com/wp-content/uploads/2023/09/1.png",
    bio: "പ്രോഗ്രസീവ്, സ്പെഷ്യാലിറ്റി ലെൻസ് വിദഗ്ധനും ഒപ്റ്റിക്കൽ കൺസൾട്ടന്റും.",
    experience: "12 years",
    socials: { twitter: "https://twitter.com/maneesh" },
    status: "Active",
  },
];

export const getTutorById = (id?: string): MockTutor | undefined =>
  id ? mockTutors.find((t) => t.id === id) : undefined;

const thumb = (seed: string) =>
  `https://images.unsplash.com/photo-${seed}?auto=format&fit=crop&w=1200&q=70`;

const v = (id: string, title: string, duration: string, locked = false): CourseVideo => ({
  id,
  title,
  duration,
  locked,
});

const sumDuration = (videos: CourseVideo[]) => {
  const total = videos.reduce((s, vid) => {
    const [m, sec] = vid.duration.split(":").map(Number);
    return s + m * 60 + (sec || 0);
  }, 0);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
};

export const formatVideoTotal = (videos: CourseVideo[]) => sumDuration(videos);

const instructor = {
  name: "Sunu Joseph",
  avatar: "https://irisacademyonline.com/wp-content/uploads/2023/09/1.png",
  bio: "Senior ophthalmic technician with 15+ years of clinical and teaching experience. Trained over 2,000 students across India.",
  courses: 3,
};

const baseLearn = [
  "Understand the science of ophthalmic lenses",
  "Master frame fitting and customer measurements",
  "Read and interpret optical prescriptions confidently",
  "Identify lens materials, coatings, and treatments",
  "Handle real customer-facing workflows in an optical store",
  "Work with cylindrical, progressive, and specialty lenses",
];

const s = (
  id: string,
  title: string,
  date: string,
  time: string,
  duration: string,
  host: string,
  mode: CourseSession["mode"] = "Live",
): CourseSession => ({ id, title, date, time, duration, host, mode });

export const mockCourses: MockCourse[] = [
  {
    id: "olt-l1",
    title: "Ophthalmic Lens Technician Course — Level 1",
    level: 1,
    tutorId: "t1",
    instructor: instructor.name,
    instructorAvatar: instructor.avatar,
    instructorBio: instructor.bio,
    instructorCourses: instructor.courses,
    category: "Ophthalmic Training",
    language: "English / Hindi",
    price: 0,
    isFree: true,
    accessDays: 90,
    rating: 4.8,
    reviews: 312,
    students: 4820,
    views: 18230,
    completion: 76,
    revenue: 0,
    publishedAt: "2026-02-10",
    updatedAt: "2026-04-22",
    status: "Published",
    thumbnail: thumb("1576091160550-2173dba999ef"),
    shortDescription:
      "A free beginner-friendly introduction to the world of ophthalmic lenses. Perfect for anyone starting their optical career.",
    description:
      "Level 1 is the foundation of the Ophthalmic Lens Technician program. You'll learn how lenses work, the anatomy of frames, basic measurement techniques, and how to confidently greet and assist customers. No prior experience required.",
    whatYouLearn: baseLearn.slice(0, 4),
    videos: [
      v("l1-v1", "Welcome & introduction to optics", "07:24"),
      v("l1-v2", "Anatomy of an eyeglass frame", "12:18"),
      v("l1-v3", "Basic lens types explained", "14:05"),
      v("l1-v4", "Your first customer interaction", "09:42"),
    ],
    sessions: [
      s("l1-s1", "Live kickoff — meet your instructor", "2026-06-02", "6:00 PM IST", "60 min", "Dr. Rajesh Nair"),
      s("l1-s2", "Q&A — career paths in optics", "2026-06-09", "7:00 PM IST", "45 min", "Dr. Rajesh Nair", "Q&A"),
    ],
  },
  {
    id: "olt-l2",
    title: "Ophthalmic Lens Technician Course — Level 2",
    level: 2,
    tutorId: "t2",
    instructor: instructor.name,
    instructorAvatar: instructor.avatar,
    instructorBio: instructor.bio,
    instructorCourses: instructor.courses,
    category: "Ophthalmic Training",
    language: "English / Hindi",
    price: 10000,
    isFree: false,
    accessDays: 180,
    rating: 4.9,
    reviews: 184,
    students: 1240,
    views: 6420,
    completion: 64,
    revenue: 12_400_000,
    publishedAt: "2026-03-05",
    updatedAt: "2026-05-01",
    status: "Published",
    thumbnail: thumb("1582719471384-894fbb16e074"),
    shortDescription:
      "The complete intermediate program covering theory and practical skills every working lens technician needs.",
    description:
      "Level 2 takes you from foundation knowledge into hands-on practice. Covers prescription reading, lens edging, frame fitting, power measurement, and real workshop scenarios with 12 in-depth video lessons.",
    whatYouLearn: baseLearn,
    videos: [
      v("l2-v1", "Theory Class 1 — Understanding prescriptions", "17:54"),
      v("l2-v2", "Theory Class 2 — Lens materials & coatings", "13:06"),
      v("l2-v3", "Theory Class 3 — Cylindrical lenses explained", "16:22", true),
      v("l2-v4", "Practical Class 1 — Reading a lensmeter", "06:16", true),
      v("l2-v5", "Practical Class 2 — Edging basics", "03:19", true),
      v("l2-v6", "Frame Fitting fundamentals", "14:20", true),
      v("l2-v7", "Power Measurement techniques", "18:40", true),
      v("l2-v8", "Pupillary Distance measurement", "09:55", true),
      v("l2-v9", "Lens insertion & alignment", "11:08", true),
      v("l2-v10", "Common customer complaints & fixes", "12:42", true),
      v("l2-v11", "Workshop tools walkthrough", "08:30", true),
      v("l2-v12", "Final assessment & next steps", "10:12", true),
    ],
    sessions: [
      s("l2-s1", "Live workshop — reading complex prescriptions", "2026-06-04", "6:30 PM IST", "90 min", "Anita Sharma"),
      s("l2-s2", "Practical demo — lensmeter walkthrough", "2026-06-11", "6:30 PM IST", "60 min", "Anita Sharma"),
      s("l2-s3", "Doubt-clearing session", "2026-06-18", "7:00 PM IST", "45 min", "Anita Sharma", "Q&A"),
    ],
  },
  {
    id: "olt-l3",
    title: "Ophthalmic Lens Technician Course — Level 3",
    level: 3,
    tutorId: "t3",
    instructor: instructor.name,
    instructorAvatar: instructor.avatar,
    instructorBio: instructor.bio,
    instructorCourses: instructor.courses,
    category: "Ophthalmic Training",
    language: "English / Hindi",
    price: 18000,
    isFree: false,
    rating: 5.0,
    reviews: 92,
    students: 540,
    views: 2810,
    completion: 58,
    revenue: 9_720_000,
    publishedAt: "2026-04-18",
    updatedAt: "2026-05-10",
    status: "Published",
    thumbnail: thumb("1501290741922-b56c0d0884af"),
    shortDescription:
      "Advanced practical mastery: progressive lenses, specialty prescriptions, and running an optical workshop.",
    description:
      "Level 3 is the premium advanced module designed for technicians ready to lead. Covers progressive and specialty lenses, complex prescriptions, troubleshooting, and shop-level workflow management.",
    whatYouLearn: [
      "Fit and dispense progressive lenses",
      "Handle high-power and specialty prescriptions",
      "Diagnose and resolve complex lens issues",
      "Run an optical workshop end-to-end",
      "Coach junior technicians",
      "Optimize stock and lens ordering",
    ],
    videos: [
      v("l3-v1", "Progressive lens deep dive", "22:10", true),
      v("l3-v2", "High-power prescriptions", "19:34", true),
      v("l3-v3", "Specialty lenses — sports & safety", "17:22", true),
      v("l3-v4", "Advanced troubleshooting", "15:08", true),
      v("l3-v5", "Workshop management workflow", "20:45", true),
      v("l3-v6", "Coaching & quality control", "14:30", true),
      v("l3-v7", "Customer retention strategies", "12:18", true),
      v("l3-v8", "Building your own optical practice", "25:02", true),
    ],
    sessions: [
      s("l3-s1", "Live masterclass — progressive lens dispensing", "2026-06-05", "6:00 PM IST", "90 min", "Vikram Mehta"),
      s("l3-s2", "Workshop management roundtable", "2026-06-12", "7:00 PM IST", "75 min", "Vikram Mehta"),
      s("l3-s3", "1:1 mentor Q&A", "2026-06-19", "7:00 PM IST", "60 min", "Vikram Mehta", "Q&A"),
    ],
  },{
  id: "olt-l4",
  title: "OPHTHALMIC LENS TECHNICIAN COURSE LEVEL 4",
  level: 1,
  tutorId: "t3",
  instructor: instructor.name,
  instructorAvatar: instructor.avatar,
  instructorBio: instructor.bio,
  instructorCourses: instructor.courses,
  category: "Career Development",
  language: "English / Hindi",
  price: 12000,
  isFree: false,
  rating: 4.9,
  reviews: 68,
  students: 420,
  views: 1950,
  completion: 71,
  revenue: 5_040_000,
  publishedAt: "2026-05-01",
  updatedAt: "2026-05-20",
  status: "Published",
  thumbnail: thumb("1521737604893-d14cc237f11d"),

  shortDescription:
    "Build confidence, communication skills, and professional habits to succeed in your career journey.",

  description:
    "This course helps students and professionals develop essential workplace skills including communication, leadership, time management, interview preparation, and career planning. Ideal for anyone looking to improve employability and professional growth.",

  whatYouLearn: [
    "Professional communication skills",
    "Resume and LinkedIn profile building",
    "Interview preparation techniques",
    "Leadership and teamwork fundamentals",
    "Time and productivity management",
    "Career planning and goal setting",
  ],

  videos: [
    v("cp1-v1", "Introduction to Career Success", "12:15", true),
    v("cp1-v2", "Building Professional Confidence", "18:22", true),
    v("cp1-v3", "Effective Workplace Communication", "21:10", true),
    v("cp1-v4", "Resume Writing Masterclass", "17:45", true),
    v("cp1-v5", "Interview Preparation Strategies", "20:08", true),
    v("cp1-v6", "Time Management Techniques", "14:55", true),
    v("cp1-v7", "Leadership & Team Collaboration", "19:30", true),
    v("cp1-v8", "Creating Your Career Roadmap", "16:42", true),
  ],

  sessions: [
    s(
      "cp1-s1",
      "Live Career Coaching Session",
      "2026-06-08",
      "6:00 PM IST",
      "90 min",
      "Vikram Mehta"
    ),
    s(
      "cp1-s2",
      "Resume & Interview Workshop",
      "2026-06-15",
      "7:00 PM IST",
      "75 min",
      "Vikram Mehta"
    ),
    s(
      "cp1-s3",
      "Career Growth Q&A",
      "2026-06-22",
      "7:00 PM IST",
      "60 min",
      "Vikram Mehta",
      "Q&A"
    ),
  ],
}
];

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

export type MockUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "Student" | "Instructor" | "Admin";
  enrolled: number;
  joined: string;
  status: "Active" | "Deactivate" | "Cancelled" | "Pending";
  avatar: string;
};

const avatar = (n: number) => `https://i.pravatar.cc/100?img=${n}`;

export const mockUsers: MockUser[] = [
  { id: "u1", name: "Rajiv Nair", email: "rajiv@example.com", phone: "+91 98200 0102", role: "Student", enrolled: 2, joined: "2026-05-15", status: "Active", avatar: avatar(11) },
  { id: "u2", name: "Ansu Mathew", email: "ansu@example.com", phone: "+91 98200 0145", role: "Student", enrolled: 1, joined: "2026-05-14", status: "Pending", avatar: avatar(12) },
  { id: "u3", name: "Teena Mathew", email: "teena@example.com", phone: "+91 98200 0188", role: "Student", enrolled: 1, joined: "2026-05-12", status: "Active", avatar: avatar(13) },
  { id: "u4", name: "Annie Anna", email: "annie@example.com", phone: "+91 98200 0190", role: "Student", enrolled: 3, joined: "2026-05-10", status: "Deactivate", avatar: avatar(14) },
  { id: "u5", name: "John Doe", email: "john@example.com", phone: "+91 98200 0211", role: "Student", enrolled: 2, joined: "2026-05-08", status: "Active", avatar: avatar(15) },
  { id: "u6", name: "Jebin Jose", email: "jebin@example.com", phone: "+91 98200 0233", role: "Student", enrolled: 1, joined: "2026-04-22", status: "Active", avatar: avatar(16) },
  { id: "u7", name: "Susan Thomas", email: "susan@example.com", phone: "+91 98200 0254", role: "Student", enrolled: 1, joined: "2026-04-12", status: "Cancelled", avatar: avatar(17) },
  { id: "u8", name: "Divya S", email: "divya@example.com", phone: "+91 98200 0276", role: "Student", enrolled: 1, joined: "2026-04-04", status: "Active", avatar: avatar(18) },
  { id: "u9", name: "Chitra Menon", email: "chitra@example.com", phone: "+91 98200 0291", role: "Student", enrolled: 2, joined: "2026-03-28", status: "Active", avatar: avatar(19) },
  { id: "u10", name: "Shahid Khan", email: "shahid@example.com", phone: "+91 98200 0312", role: "Student", enrolled: 1, joined: "2026-03-20", status: "Pending", avatar: avatar(20) },
  { id: "u11", name: "Nishad M", email: "nishad@example.com", phone: "+91 98200 0334", role: "Student", enrolled: 1, joined: "2026-03-11", status: "Active", avatar: avatar(21) },
  { id: "u12", name: "Hari", email: "hari@example.com", phone: "+91 98200 0355", role: "Student", enrolled: 2, joined: "2026-02-28", status: "Active", avatar: avatar(22) },
];

export const mockInstructors = mockUsers.filter((u) => u.role === "Instructor");

export type MockEnrollment = {
  id: string;
  user: string;
  course: string;
  date: string;
  progress: number;
  status: "In Progress" | "Completed" | "Refunded";
};

export const mockEnrollments: MockEnrollment[] = [
  { id: "e1", user: "Emily Carter", course: mockCourses[1].title, date: "2026-04-22", progress: 78, status: "In Progress" },
  { id: "e2", user: "Liam Johnson", course: mockCourses[0].title, date: "2026-03-18", progress: 100, status: "Completed" },
  { id: "e3", user: "Noah Williams", course: mockCourses[2].title, date: "2026-02-09", progress: 45, status: "In Progress" },
  { id: "e4", user: "Olivia Brown", course: mockCourses[0].title, date: "2026-04-12", progress: 100, status: "Completed" },
  { id: "e5", user: "Ava Davis", course: mockCourses[1].title, date: "2026-04-30", progress: 12, status: "In Progress" },
];

export type MockTransaction = {
  id: string;
  user: string;
  course: string;
  amount: number;
  method: "Card" | "UPI" | "Net Banking";
  date: string;
  status: "Paid" | "Pending" | "Refunded";
};

export const mockTransactions: MockTransaction[] = [
  { id: "TXN-10241", user: "Emily Carter", course: mockCourses[1].title, amount: 10000, method: "Card", date: "2026-05-02", status: "Paid" },
  { id: "TXN-10242", user: "Noah Williams", course: mockCourses[2].title, amount: 18000, method: "UPI", date: "2026-05-02", status: "Paid" },
  { id: "TXN-10243", user: "Ava Davis", course: mockCourses[1].title, amount: 10000, method: "Card", date: "2026-04-29", status: "Pending" },
];

export type MockReview = {
  id: string;
  user: string;
  avatar: string;
  course: string;
  rating: number;
  comment: string;
  date: string;
};

export const mockReviews: MockReview[] = [
  { id: "r1", user: "Emily Carter", avatar: avatar(11), course: mockCourses[1].title, rating: 5, comment: "Best course on lens technician work — clear, practical, and well-paced.", date: "2026-05-01" },
  { id: "r2", user: "Liam Johnson", avatar: avatar(12), course: mockCourses[0].title, rating: 5, comment: "Loved the free intro. Dr. Nair is a phenomenal teacher.", date: "2026-04-28" },
  { id: "r3", user: "Noah Williams", avatar: avatar(14), course: mockCourses[2].title, rating: 4, comment: "Solid advanced material, worth every rupee.", date: "2026-04-22" },
];

export type MockNotification = {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
  type: "course" | "user" | "payment" | "system";
};

export const mockNotifications: MockNotification[] = [
  { id: "n1", title: "New enrollment", body: "Emily Carter enrolled in Level 2.", time: "12 min ago", read: false, type: "course" },
  { id: "n2", title: "Payment received", body: "₹10,000 received from Emily Carter.", time: "1 h ago", read: false, type: "payment" },
];

export const mockCategories = [
  { id: "cat1", name: "Ophthalmic Training", courses: 3, color: "var(--accent)" },
];

export const revenueSeries = [
  { month: "Nov", revenue: 280000, students: 142 },
  { month: "Dec", revenue: 365000, students: 182 },
  { month: "Jan", revenue: 312000, students: 156 },
  { month: "Feb", revenue: 428000, students: 214 },
  { month: "Mar", revenue: 519000, students: 259 },
  { month: "Apr", revenue: 587000, students: 293 },
  { month: "May", revenue: 642000, students: 321 },
];

export const sparkUp = [4, 6, 5, 8, 7, 10, 12, 11, 14, 16, 15, 18];
export const sparkDown = [12, 11, 13, 9, 10, 8, 7, 8, 6, 7, 5, 6];
export const sparkFlat = [8, 9, 8, 10, 9, 11, 10, 12, 11, 13, 12, 14];

export const topCoursesData = mockCourses
  .slice()
  .sort((a, b) => b.revenue - a.revenue)
  .map((c) => ({ name: `Level ${c.level}`, revenue: c.revenue, students: c.students }));

export const platformStats = {
  totalCourses: mockCourses.length,
  totalStudents: mockUsers.length,
  totalRevenue: mockCourses.reduce((s, c) => s + c.revenue, 0),
  activeUsers: mockUsers.filter((u) => u.status === "Active").length,
  monthlySales: 642000,
  totalEnrollments: mockCourses.reduce((s, c) => s + c.students, 0),
};