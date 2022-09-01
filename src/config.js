let baseUrl = 'http://localhost:5000/api';
let mediaUrl = 'http://localhost:5000';

if (window.location.host === 'adzone-dev.falconweb.app') {
  baseUrl = 'https://adzone-api-dev.falconweb.app/api';
  mediaUrl = 'https://adzone-dev.falconweb.app/';
} else if (window.location.host === 'adzone-qa.falconweb.app') {
  baseUrl = 'https://adzone-api-qa.falconweb.app/api';
  mediaUrl = 'https://adzone-qa.falconweb.app/';
} else if (window.location.host === 'adzone-staging.falconweb.app') {
  baseUrl = 'https://adzone-api-staging.falconweb.app/api';
  mediaUrl = 'https://adzone-staging.falconweb.app/';
}

module.exports = { baseUrl, mediaUrl };
