module.exports = {
  allowCypressEnv: false,

  env: {
    baseUrl_stage: 'http://localhost:4000',
    baseUrl_prod: 'http://juliodelima.com.br'

  },

  e2e: {
    baseUrl: 'http://localhost:4000',
    // video: true,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
};
