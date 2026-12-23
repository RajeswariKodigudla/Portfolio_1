export const PROFILE = {
  name: "Rajeswari Kodigudla",
  title: "Full Stack Developer",
  email: "kodigudlarajeswari51@gmail.com",
  linkedin: "https://www.linkedin.com/in/rajeswari-kodigudla-2351a9345",
  github: "https://github.com/RajeswariKodigudla",
  githubUsername: "RajeswariKodigudla",

  photo: process.env.PUBLIC_URL + "/profile.png",
  resume: process.env.PUBLIC_URL + "/Rajeswari_Resume.pdf",
};

export const FEATURED_REPOS = [
  {
    id: 1,
    name: "Employee Management System",
    description:
      "Django application for managing employee records and departments, with CRUD operations, authentication, and role-based access control. Deployed on Render.",
    technologies: ["Python", "Django", "HTML", "CSS", "JavaScript", "SQLite"],
    html_url:
      "https://github.com/RajeswariKodigudla/employee-management-system",
    demo_url: null,
  },
  {
    id: 2,
    name: "Fake News Detection Using Machine Learning",
    description:
      "NLP project using TF-IDF and classification models to identify real and fake news; the Random Forest model achieved 92% accuracy.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "NLP",
      "TF-IDF",
      "Jupyter Notebook",
    ],
    html_url:
      "https://github.com/RajeswariKodigudla/Fake-News-Detection-Using-Machine-Learning",
    demo_url: null,
  },
  {
    id: 3,
    name: "Weather Application",
    description:
      "Responsive weather app with city search and current-location support, powered by Open-Meteo and browser geolocation.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Open-Meteo API",
      "Fetch API",
      "Geolocation API",
      "Vite",
    ],
    html_url: "https://github.com/RajeswariKodigudla/Weather-App_1",
    demo_url: null,
  },
];

export function mergeFeaturedRepos(apiRepos) {
  const apiMap = new Map(
    apiRepos.map((repo) => [repo.name.toLowerCase(), repo])
  );

  return FEATURED_REPOS.map((featured) => {
    const live = apiMap.get(featured.name.toLowerCase());
    return live
      ? { ...featured, ...live, image: featured.image, demo_url: featured.demo_url }
      : featured;
  });
}