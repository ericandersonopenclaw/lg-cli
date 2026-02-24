#!/usr/bin/env node

// lg - Company logo fetcher
// Usage: lg <company>

const https = require('https');

const company = process.argv[2];

if (!company || company === '--help') {
  console.log(`lg 🏢 - Company logo fetcher

Usage: lg <company>

Examples:
  lg github
  lg google
  lg airbnb
`);
  process.exit(0);
}

const url = `https://logo.clearbit.com/${company}.com`;

console.log(`\n🏢 ${company}\n`);
console.log(url);
console.log('');