import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:3001",
    viewportWidth: 1280,
    viewportHeight: 800,
    defaultCommandTimeout: 10000,

    // Animations need a moment to load
    // Give Three.js time to initialize
    pageLoadTimeout: 15000,

    // Keep videos for debugging animation tests
    video: true,
    videoCompression: 32,

    // Screenshots on failure help see what the canvas looked like
    screenshotOnRunFailure: true,

    setupNodeEvents(on, config) {
      // No plugins needed yet
    },
  },

  component: {
    devServer: {
      framework: "react",
      bundler: "vite",
    },
  },
});
