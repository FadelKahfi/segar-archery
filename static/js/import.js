import { initFlowbite } from "flowbite";

import Swiper from "swiper/bundle";

import { initMotion } from "./motion.js";

// Exposed for the inline page scripts (coaches loop on index).
window.Swiper = Swiper;

initFlowbite();
initMotion();
