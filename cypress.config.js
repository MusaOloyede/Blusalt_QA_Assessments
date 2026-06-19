const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://www.uitestingplayground.com",
    chromeWebSecurity: false
  }
});