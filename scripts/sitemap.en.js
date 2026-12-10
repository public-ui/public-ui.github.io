#!/usr/bin/env node

const fs = require('fs');
const { PUBLIC_BASE_URL, baseUrl } = require('../version.config.js');

const SITEMAP = './build/sitemap.xml';
const CHARSET = 'utf-8';

// Bei `noIndex` (Vorschau-Versionen) erzeugt Docusaurus keine Sitemap.
if (!fs.existsSync(SITEMAP)) {
	console.log(`${SITEMAP} not found, skipping English sitemap entries.`);
	process.exit(0);
}

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const siteRoot = `${PUBLIC_BASE_URL}${baseUrl}`;

const xml = fs.readFileSync(SITEMAP, CHARSET).replace(/\r*\n*\t*/g, '');
const urls = xml.replace(/.*<urlset[^>]+>/, '').replace(/<\/urlset>.*/, '');
const enUrls = urls.replace(new RegExp(escapeRegExp(siteRoot), 'g'), `${siteRoot}en/`);

fs.writeFileSync(SITEMAP, xml.replace(/<\/urlset>.*/, `${enUrls}</urlset>`), CHARSET);
