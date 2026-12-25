export const BEATFILM_URL = "https://api.nomoreparties.co/beatfilm-movies";
export const BASE_BEATFILM_URL = "https://api.nomoreparties.co";
// Relative: the API is on the same host as the frontend (locally, in the
// cluster and on ststas.dev), so one build works everywhere without CORS
export const BASE_USER_URL = "/movies/api";

export const ICONS = [
  "HTML",
  "CSS",
  "JS",
  "React",
  "Git",
  "Express.js",
  "mongoDB",
];

export const PORTFOLIO = [
  {
    name: "Desktop Website",
    link: "https://ststas.github.io/projects/how-to-learn",
  },
  {
    name: "Responsive Website",
    link: "https://ststas.github.io/projects/russian-travel",
  },
  {
    name: "Single Page Application",
    link: "https://ststas.github.io/projects/mestoreact",
  },
];

export const LARGE_SCREEN = 1280;
export const MID_SCREEN = 768;
export const LARGE_SCREEN_MOVIES = 12;
export const MID_SCREEN_MOVIES = 8;
export const SMALL_SCREEN_MOVIES = 5;
export const LARGE_SCREEN_ADD_MOVIES = 3;
export const MID_SCREEN_ADD_MOVIES = 2;

export const RegExPassword = "^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$";
export const PasswordError =
  "Password must be at least 8 characters including a lowercase letter, an uppercase letter, and a number.";
