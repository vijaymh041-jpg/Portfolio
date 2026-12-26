export const profile = {
  name: "Vijay M H",
  headline: "Software Engineer | Full-Stack Developer & Cloud/DevOps",
  tagline:
    "2026 Computer Science & Business Systems graduate building scalable full-stack web applications, containerized microservices, and automated AWS CI/CD pipelines.",
  location: "Davanagere, Karnataka, India",
  availability: "Open to Bengaluru & Chennai",
  email: "vijaymh041@gmail.com",
  phone: "+91 948-294-2999",
  phoneHref: "tel:+919482942999",
  github: "https://github.com/vijaymh041-jpg",
  linkedin: "https://linkedin.com/in/vijay-m-h",
  resume: "/Vijay_MH_Resume.pdf",
};

export const about =
  "Software Engineer with hands-on academic and internship experience in full-stack development, AWS infrastructure, and CI/CD automation. Adept at building backend microservices and orchestrating cloud-native deployments. Seeking to leverage strong programming fundamentals and platform engineering skills to drive robust technical solutions in scalable software engineering and cloud infrastructure.";

export const education = {
  degree: "Bachelor of Engineering in Computer Science and Business Systems",
  institution: "Bapuji Institute of Engineering and Technology (BIET), Davanagere, Karnataka",
  duration: "Dec 2022 – Aug 2026",
  cgpa: "8.47 / 10",
};

export const experience = [
  {
    role: "Software Development Intern",
    company: "Hindustan Aeronautics Limited (HAL)",
    location: "Bengaluru, Karnataka",
    duration: "Jul 2026 – Aug 2026",
    points: [
      {
        label: "Full-Stack Development",
        text: "Engineered an operational Work Progress Tracking System using a React frontend and Django backend to digitize daily task assignments and deadline enforcement for facility operations.",
      },
      {
        label: "Database Architecture",
        text: "Established a structured MySQL database schema to capture granular, sequential data updates, allowing supervisors to monitor volume-based task progression in real-time.",
      },
    ],
  },
  {
    role: "DevOps Intern",
    company: "Vtricks Technologies",
    location: "Bengaluru, Karnataka",
    duration: "Feb 2026 – May 2026",
    points: [
      {
        label: "Infrastructure & Orchestration",
        text: "Provisioned and managed AWS environments (VPCs, EC2) and EKS clusters, and administered containerized workloads via Kubernetes and Ingress routing.",
      },
      {
        label: "CI/CD Automation",
        text: "Configured Jenkins pipelines to automate software delivery for microservices, integrating SonarQube for code quality checks prior to ECR deployment.",
      },
    ],
  },
];

export const projects = [
  {
    name: "KubeStore",
    subtitle: "Nexus Microservices E-Commerce Platform",
    duration: "Mar 2026 – May 2026",
    summary: [
      "Architected a containerized e-commerce platform with a React frontend and microservices backend, deployed on AWS infrastructure to handle dynamic traffic scaling.",
      "Built an end-to-end CI/CD pipeline using Jenkins, enforcing code quality and security standards with SonarQube to automate build and deployment workflows.",
      "Oversaw Kubernetes workloads and container orchestration across 5+ microservices, ensuring reliable service availability and scaling.",
    ],
    stack: [
      "AWS (EC2, S3, VPC, EKS, ECR, IAM, EBS)",
      "Docker",
      "Kubernetes",
      "Jenkins",
      "SonarQube",
      "React",
      "Python",
    ],
    // Replace this URL with the KubeStore repository when it is published.
    github: "https://github.com/vijaymh041-jpg",
    live: "",
  },
  {
    name: "SyncMind Scheduler",
    subtitle: "AI-Powered Productivity Platform",
    duration: "Jun 2025 – Aug 2025",
    summary: [
      "Designed a containerized microservices platform deployed on AWS EC2 via Docker Compose, utilizing an Nginx API gateway for secure, reverse-proxied traffic routing.",
      'Integrated the Google Gemini API to engineer a context-aware chatbot and "Magic Fill" feature, parsing natural language into structured daily schedules.',
      "Enforced strict cross-container security, featuring stateless JWT authentication, robust password hashing, and 2FA/OTP verification via Brevo SMTP.",
    ],
    stack: [
      "React",
      "Python (Flask)",
      "MongoDB",
      "Docker",
      "Nginx",
      "AWS (EC2)",
      "Google Gemini API",
    ],
    // Replace this URL with the SyncMind Scheduler repository when it is published.
    github: "https://github.com/vijaymh041-jpg",
    // Replace with the live demo URL, for example "https://syncmind.vercel.app".
    live: "",
  },
];

export const skills = [
  {
    title: "Cloud & DevOps",
    items: ["AWS (EC2, S3, VPC, EKS, ECR, IAM, EBS)", "Docker", "Kubernetes", "Jenkins", "SonarQube"],
  },
  {
    title: "Programming Languages",
    items: ["Python", "Java", "C", "JavaScript"],
  },
  {
    title: "Web & API Development",
    items: ["React", "Django", "Flask", "HTML", "CSS"],
  },
  {
    title: "Databases",
    items: ["MySQL", "MongoDB", "SQL"],
  },
  {
    title: "Tools & Environments",
    items: ["Git", "GitHub", "Linux (Ubuntu)", "Nginx"],
  },
];

export const certifications = [
  { name: "Cloud Computing (Elite Badge)", issuer: "NPTEL" },
  { name: "Web Development with Python", issuer: "ICT Academy & Infosys Foundation" },
  { name: "Journey to Cloud: Envisioning Your Solution", issuer: "IBM SkillsBuild" },
];

export const navLinks: ReadonlyArray<readonly [string, string]> = [
  ["about", "About"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["certifications", "Certifications"],
  ["contact", "Contact"],
];
