#!/usr/bin/env node
const fs = require('fs');
const readline = require('readline');

// Define redaction patterns
const emailRegex = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi;
const apiKeyRegex = /\b[A-Za-z0-9]{32,}\b/g; // assuming API keys are 32+ chars
const cardRegex = /\b\d{4}[-\s]?\d{4}[-\s]?\d{4}[-\s]?\d{4}\b/g;

// Function to redact a line
function redactLine(line) {
  return line
    .replace(emailRegex, 'REDACTED_EMAIL')
    .replace(apiKeyRegex, 'REDACTED_API_KEY')
    .replace(cardRegex, 'REDACTED_CARD');
}

// Stream processing
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false
});

rl.on('line', (line) => {
  console.log(redactLine(line));
});

rl.on('close', () => {
  // End of input
});
