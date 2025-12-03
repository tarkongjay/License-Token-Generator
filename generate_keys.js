const crypto = require('crypto');
const fs = require('fs');

// Generate RSA Key Pair
const { publicKey, privateKey } = crypto.generateKeyPairSync('rsa', {
  modulusLength: 2048,
  publicKeyEncoding: {
    type: 'spki',
    format: 'pem'
  },
  privateKeyEncoding: {
    type: 'pkcs8',
    format: 'pem'
  }
});

// Save to files
fs.writeFileSync('license_private.pem', privateKey);
fs.writeFileSync('license_public.pem', publicKey);

console.log('✅ Keys generated successfully');
console.log(' - license_private.pem (KEEP SECRET)');
console.log(' - license_public.pem (use in Apex)');
