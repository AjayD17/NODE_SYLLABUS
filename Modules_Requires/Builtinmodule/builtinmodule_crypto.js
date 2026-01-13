// Definition:
// The crypto module in Node.js provides cryptographic functionality — like encrypting, decrypting, hashing, and generating secure random data.

// crypto module → (security-related operations).
// Example: password hash -> secret key generate.

// Eg: 1
const crypto = require('crypto');

const hash1 = crypto.createHash('sha256').update('mypassword').digest('hex');
console.log("Hashed password1:", hash1);

// Eg: 2

const hash2 = crypto.createHash('sha256').update('Ajay123').digest('hex');
console.log("Hashed password2:", hash2);

// Note:
// Hexadecimal (Base 16): (0-9) & (A - F)
// Sha256 - Secure Hash Algorithm - 256 bits version

