const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.hudl.com',
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
    viewportWidth: 1280,
    viewportHeight: 800,
    pageLoadTimeout: 120000,
    defaultCommandTimeout: 30000,
    testIsolation: true,
    retries: {
      runMode: 2,
      openMode: 1,
    },
    env: {
      hudl_timeout: 15000,
    },
    setupNodeEvents(on, config) {
      config.env.email = process.env.CYPRESS_email || config.env.email;
      config.env.password = process.env.CYPRESS_password || config.env.password;
      return config;
    },
    video: true,
    screenshotsFolder: 'cypress/screenshots',
  },
});