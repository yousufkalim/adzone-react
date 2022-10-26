let baseUrl = 'https://shuja.loca.lt/api';
let mediaUrl = 'https://shuja.loca.lt/';

if (window.location.host === 'adzone-dev.falconweb.app') {
  baseUrl = 'https://adzone-api-dev.falconweb.app/api';
  mediaUrl = 'https://adzone-api-dev.falconweb.app/';
} else if (window.location.host === 'adzone-qa.falconweb.app') {
  baseUrl = 'https://adzone-api-qa.falconweb.app/api';
  mediaUrl = 'https://adzone-api-qa.falconweb.app/';
} else if (window.location.host === 'adzone-staging.falconweb.app') {
  baseUrl = 'https://adzone-api-staging.falconweb.app/api';
  mediaUrl = 'https://adzone-api-staging.falconweb.app/';
}

module.exports = { baseUrl, mediaUrl };
