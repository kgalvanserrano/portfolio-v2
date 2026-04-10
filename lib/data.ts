export type Project = {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  tech: string[];
  image: string;
  liveUrl?: string;
  codeUrl?: string;
  badge?: string;
};

export type OtherWork = {
  title: string;
  description: string;
  url?: string;
};

export const siteConfig = {
  name: "Kevin Galvan Serrano",
  title: "Software Developer",
  email: "kevin.galvanserrano@gmail.com",
  github: "https://github.com/kevingalvanserrano",
  linkedin: "https://www.linkedin.com/in/kevingalvanserrano",
  location: "San Jose, CA",
} as const;

export const bio =
  "Full-stack developer with experience at NASA Ames Research Center building data platforms, and currently architecting mobile social platforms at Conosi using React Native and Supabase. Specialized in building scalable, user-centric applications from the ground up.";

export const bentoCards = [
  { label: "Location", value: "San Jose, CA", icon: "map-pin" },
  { label: "Stack", value: "React · Node.js · Python", icon: "code" },
  { label: "Education", value: "B.S. MIS, San Jose State", icon: "graduation-cap" },
  { label: "Status", value: "Available for opportunities", icon: "circle-check" },
] as const;

export const projects: Project[] = [
  {
    slug: "conosi",
    title: "Conosi",
    description:
      "A mobile social platform for educators to connect, share resources, and collaborate in real-time.",
    longDescription:
      "Architected and developed a complete mobile social platform for educators using React Native and Expo. Built full-stack authentication with user registration, login validation, and secure session management. Implemented real-time messaging, social feed with interactions, and content creation workflows. Designed complex navigation flows with tab-based architecture and nested routing. Created comprehensive user profile management with role-based features for teachers and administrators. Currently leading backend integration using Supabase for production deployment and scalable data management.",
    tech: ["React Native", "Expo", "Supabase", "TypeScript"],
    image: "/projects/conosi.png",
    badge: "Beta",
  },
  {
    slug: "budget-tracker",
    title: "Budget Tracker",
    description:
      "A responsive budget tracker with interactive visualizations, category insights, and client-side persistence.",
    longDescription:
      "Built a responsive React budget tracker with interactive Chart.js visualizations, category insights, and client-side persistence using localStorage. Mobile-first UI with SPA routing and a clean design. Production-ready and deployed.",
    tech: ["React", "Vite", "JavaScript", "Chart.js"],
    image: "/projects/budget-tracker.png",
    liveUrl: "https://budget-tracker-kgs.vercel.app",
    codeUrl: "https://github.com/kevingalvanserrano/budget-tracker",
  },
  {
    slug: "weather-dashboard",
    title: "Weather Dashboard",
    description:
      "A responsive dashboard with real-time weather data, 5-day forecasts, and debounced city search.",
    longDescription:
      "Built a responsive React + Vite dashboard that fetches weather and 5-day forecasts from the OpenWeather One Call and Geocoding APIs. Features debounced city search, defensive JSON parsing, responsive UI components, and animation-friendly design. Deployed as a static site.",
    tech: ["React", "Vite", "JavaScript", "OpenWeather API"],
    image: "/projects/weather-dashboard.png",
    liveUrl: "https://weather-dashboard-kgs.vercel.app",
    codeUrl: "https://github.com/kevingalvanserrano/weather-dashboard",
  },
];

export const otherWork: OtherWork[] = [
  {
    title: "Yelp Open Dataset Challenge",
    description:
      "Analyzed 8.6M+ Yelp reviews and 160K business profiles using Python, SQL, Tableau, and Databricks to study restaurant rating patterns.",
    url: "https://databricks-prod-cloudfront.cloud.databricks.com/public/placeholder",
  },
];
