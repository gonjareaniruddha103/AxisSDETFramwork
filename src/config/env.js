require('dotenv').config();

module.exports = {
  baseURL: process.env.BASE_URL || 'https://www.saucedemo.com/',
  apiBaseURL: process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com',
  headless: process.env.HEADLESS !== 'false',
  browser: process.env.BROWSER || 'chromium'
};
