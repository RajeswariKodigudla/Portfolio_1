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
    name: "Portfolio",
    description: "Personal portfolio website built with React and modern UI design.",
    html_url: "https://github.com/RajeswariKodigudla/Portfolio",
    demo_url: null,
    image: process.env.PUBLIC_URL + "/projects/portfolio.png",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    id: 2,
    name: "To_Do_List",
    description: "Task manager with local storage and full CRUD functionality in React.",
    html_url: "https://github.com/RajeswariKodigudla/To_Do_List",
    demo_url: null,
    image: process.env.PUBLIC_URL + "/projects/todo-list.png",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    id: 3,
    name: "Calculator-App",
    description: "A clean calculator application built with HTML, CSS and JavaScript.",
    html_url: "https://github.com/RajeswariKodigudla/Calculator-App",
    demo_url: "https://rajeswarikodigudla.github.io/Calculator-App/",
    image: process.env.PUBLIC_URL + "/projects/calculator.png",
    language: "HTML",
    stargazers_count: 0,
    forks_count: 0,
  },
  {
    id: 4,
    name: "Weather-App",
    description: "Weather application showing real-time temperature and conditions by city.",
    html_url: "https://github.com/RajeswariKodigudla/Weather-App",
    demo_url: null,
    image: process.env.PUBLIC_URL + "/projects/weather-app.png",
    language: "JavaScript",
    stargazers_count: 0,
    forks_count: 0,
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