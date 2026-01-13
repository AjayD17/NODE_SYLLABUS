// Node.js File Reading Example
const fs = require('fs');
const fileName = 'read.txt';
const defaultContent = 'Hello Node.js! This is a sample text file.';

// Step 1: Check if file exists, if not create it
if (!fs.existsSync(fileName)) {
    fs.writeFileSync(fileName, defaultContent);
    console.log(`File '${fileName}' created with default content.`);
}

// Step 2: Asynchronous File Reading (Non-blocking): 
// Async (non-blocking) → callback executes later, Node.js moves to next code immediately.
fs.readFile(fileName, 'utf8', (err, data) => {   // Don't wait Node.js... 
// Async (non-blocking) → callback executes later
    if (err) {
        console.error('Async Error reading file:', err);
        return;
    }
    console.log('Async File Content:\n', data);
});

// Step 3: Synchronous File Reading (Blocking)
try {
    const data = fs.readFileSync(fileName, 'utf8');   // It will be wait Node.js...
    console.log('Sync File Content:\n', data);
} catch (err) {
    console.error('Sync Error reading file:', err);
}
