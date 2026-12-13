export interface RecommendationItem {
  id?: string;
  _id?: string;
  order?: number;
  authorName: string;
  authorRole: string;
  authorCompany: string;
  relationship: string;
  date: string;
  content: string;
  tags?: string[];
  source?: string;
  authorProfileUrl?: string | null;
  documentUrl?: string | null;
  authorAvatarUrl?: string | null;
  featured?: boolean;
}

export const SEEDED_RECOMMENDATIONS: RecommendationItem[] = [
  {
    order: 0,
    authorName: "YongSik Joe",
    authorRole: "Co-founder",
    authorCompany: "LOM Tech & HK Green Systems",
    relationship: "YongSik managed Arkar directly",
    date: "March 30, 2026",
    source: "LinkedIn",
    authorProfileUrl: "https://www.linkedin.com/in/yongsik-joe-663502108/",
    documentUrl: null,
    authorAvatarUrl: null,
    featured: true,
    tags: ["React.js", "Communication", "Adaptability", "Team-First"],
    content: [
      "I had the pleasure of working with Arkar during his time as a Junior Frontend Developer at our company. Throughout our collaboration on React.js projects, he proved to be a valuable asset to the team.",
      "What stood out most was his exceptional communication skills. He has a strong command of English, which made discussing complex requirements and collaborating on tasks seamless and efficient.",
      "Technically, Arkar showed great adaptability. He was able to jump into our existing codebase and structures without difficulty, demonstrating a solid understanding of established patterns. While he is still at an early stage in his career and continues to build his experience, his ability to navigate and contribute to a professional development environment is impressive.",
      'Above all, Arkar has a proactive mindset. He is someone who truly goes above and beyond for the team, often showing a level of dedication and a "team-first" attitude that is rare to find. I highly value his work ethic and have no doubt that he will continue to grow into a strong developer.',
      "I highly recommend Arkar for any team looking for a dedicated and communicative developer.",
    ].join("\n\n"),
  },
  {
    order: 1,
    authorName: "Mya Thandar",
    authorRole: "HR/Admin Director",
    authorCompany: "LOM TECH Limited",
    relationship: "HR/Admin Director at LOM TECH Limited",
    date: "December 2, 2025",
    source: "PDF Letter",
    authorProfileUrl: null,
    documentUrl:
      "https://drive.google.com/file/d/1YWasbmdbSv1iHehIW6VlS1-IwekJypEj/view?usp=drive_link",
    authorAvatarUrl: null,
    featured: false,
    tags: ["Professionalism", "Dedication", "Work Ethic", "Dependable"],
    content: [
      "I am pleased to recommend Mr. Arkar Chan Myae who has been a valued member of our team at LOM TECH Limited. During his tenure with us, he consistently demonstrated professionalism, dedication, and a strong work ethic.",
      "Mr. Arkar Chan Myae performed his duties responsibly and worked well with the team. He is dependable and carried out tasks with a positive attitude.",
      "I wholeheartedly recommend him without reservation.",
      "Please feel free to contact us at hello@lomtech.net if you require any further information.",
    ].join("\n\n"),
  },
  {
    order: 2,
    authorName: "Dr. Han Min Htut",
    authorRole: "Managing Director",
    authorCompany: "BioCare Co., Ltd.",
    relationship:
      "Managing Director at BioCare Co., Ltd. (Jul 2024 – Mar 2025)",
    date: "December 2, 2025",
    source: "PDF Letter",
    authorProfileUrl: null,
    documentUrl:
      "https://drive.google.com/file/d/18ZpdlcsM-o1dMSwiMmJNKlTPxlMhy9oP/view?usp=drivesdk",
    authorAvatarUrl: null,
    featured: false,
    tags: ["Communication", "Initiative", "Presentation", "Digital Marketing"],
    content: [
      "This is to certify that Mr. Arkar Chan Myae was employed by BioCare Company as a Medical Representative in the Sales & Marketing Department from July 2024 to March 2025.",
      "It is my pleasure to recommend Mr. Arkar Chan Myae for employment with your organization. During his time with us, he demonstrated strong learning ability and initiative. He quickly understood many new products and effectively delivered presentations and training sessions to our team. His communication skills are excellent, and he maintains positive and cooperative relationships with his colleagues. He is patient with both customers and team members, consistently handling interactions in a professional and respectful manner.",
      "Mr. Arkar Chan Myae also has strong selling skills, which helped him reach his targets and support the team's performance. His interest in digital marketing is also a useful advantage for his work in Sales & Marketing. He performed well in all responsibilities assigned to him and met the expectations set by our management team. His strong work ethic, discipline, and reliable performance made him a valuable member of our department.",
      "Additionally, he has a pleasant personality, works well with others, and consistently contributes to his team's overall success.",
      "Should you require any further information, please do not hesitate to contact me at hr@biocaremm.com. Thank you for considering my recommendation, and I am certain that he will prove to be a valuable addition to your team.",
    ].join("\n\n"),
  },
  {
    order: 3,
    authorName: "Dr. Myo Win Zaw",
    authorRole: "Lecturer (Dept. of Science) & Academic Program Coordinator",
    authorCompany: "IIP International School",
    relationship: "Supervised Arkar as Assistant Teacher (Aug 2022 – Apr 2023)",
    date: "February 20, 2024",
    source: "PDF Letter",
    authorProfileUrl: null,
    documentUrl:
      "https://drive.google.com/file/d/1hGh5F5xDE__WE8V-q2rHvajbtQc-SmZo/view?usp=drivesdk",
    authorAvatarUrl: null,
    featured: false,
    tags: ["Communication", "Organized", "Reliable", "Independent"],
    content: [
      "I am writing this reference at the request of Mr. Arkar Chan Myae who is an applicant of your organization. It's my absolute pleasure to recommend Arkar to be your organization applicant. He has been an employee here at IIP INTERNATIONAL SCHOOL under the title of Assistant Teacher from 1st August 2022 to 31st April 2023.",
      "Arkar has excellent communication skills. In addition, he is extremely organized, reliable and computer literate. He can work independently and is able to follow through the orders and instruction very well. Arkar was quick to volunteer to assist others areas of the school as well.",
      "In conclusion, I would highly recommend Mr. Arkar Chan Myae to be your applicant and he will be a positive addition and proud representative of your organization.",
    ].join("\n\n"),
  },
];
