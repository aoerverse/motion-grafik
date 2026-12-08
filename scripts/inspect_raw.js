const fs = require('fs');

const buf = fs.readFileSync('public/assets/aoerverse033/audio/vo-01-hook.wav');
console.log("First 64 bytes of vo-01-hook.wav:");
console.log(buf.slice(0, 64).toString('hex'));
console.log("Ascii representation of bytes 0-64:");
console.log(buf.slice(0, 64).toString('utf8').replace(/[^\x20-\x7E]/g, '.'));

console.log("\nBytes 44-100 (first 56 bytes of raw payload):");
console.log(buf.slice(44, 100).toString('hex'));
console.log(buf.slice(44, 100).toString('utf8').replace(/[^\x20-\x7E]/g, '.'));

console.log("\nLast 64 bytes of vo-01-hook.wav:");
console.log(buf.slice(buf.length - 64).toString('hex'));
console.log(buf.slice(buf.length - 64).toString('utf8').replace(/[^\x20-\x7E]/g, '.'));
