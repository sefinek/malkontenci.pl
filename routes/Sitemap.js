const router = require('express').Router();
const { createSitemap } = require('../utils/sitemap.js');

const PATHS = ['/', '/test', '/moje-certyfikaty', '/statystyki', '/uznania', '/polityka-prywatnosci'];

router.get('/sitemap.xml', createSitemap(() => PATHS.map(loc => ({ loc }))));

module.exports = router;
