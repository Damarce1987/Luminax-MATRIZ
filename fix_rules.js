
const fs = require('fs');

let content = fs.readFileSync('firestore.rules', 'utf8');

// Replace timestamp checks
content = content.replace(/data\.timestamp == requestTime\(\)/g, 'data.timestamp is timestamp');
content = content.replace(/data\.timestamp == request\.time/g, 'data.timestamp is timestamp');
content = content.replace(/data\.createdAt == request\.time/g, 'data.createdAt is timestamp');
content = content.replace(/data\.updatedAt == request\.time/g, 'data.updatedAt is timestamp');

fs.writeFileSync('firestore.rules', content);
console.log('Rules updated successfully.');
