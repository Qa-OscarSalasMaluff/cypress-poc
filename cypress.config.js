const { defineConfig } = require('cypress')

module.exports = defineConfig({

  e2e: {

    baseUrl: 'https://www.saucedemo.com',

setupNodeEvents() {
  // implement node event listeners here
},

    screenshotOnRunFailure: true

  }

})
