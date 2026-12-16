const morgan = require('morgan');
const maskUrl = require('./maskUrl.js');

const UPTIME_BOT_UA = 'Better Uptime Bot Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/74.0.3729.169 Safari/537.36';
const skip = req => req.headers['user-agent'] === UPTIME_BOT_UA;

morgan.token('safe-url', req => maskUrl(morgan.url(req)));
morgan.token('safe-referrer', req => maskUrl(morgan.referrer(req)));

module.exports = morgan('[:status :method :response-time ms] :safe-url :user-agent :remote-addr ":safe-referrer"', { skip });
