import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, "index.html"),
        about: resolve(import.meta.dirname, "about.html"),
        services: resolve(import.meta.dirname, "services.html"),
        gallery: resolve(import.meta.dirname, "gallery.html"),
        reviews: resolve(import.meta.dirname, "reviews.html"),
        contact: resolve(import.meta.dirname, "contact.html"),
      },
    },
  },
});
