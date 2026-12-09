import { renderLayout } from "./layout.js";
import { initHeader } from "./components/header.js";
import { initAbout } from "./components/about.js";
import { initServices } from "./components/services.js";
import { initReviews } from "./components/reviews.js";
import { initContact } from "./components/contact.js";
import { initGallery } from "./components/gallery.js";

renderLayout();
initHeader();
initAbout();
initServices();
initReviews();
initContact();
initGallery();
