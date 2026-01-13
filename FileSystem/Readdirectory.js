// Import File System module
const fs = require('fs');
const path = './';  // Current directory (you can change to any folder path)

// ✅ Asynchronous Way (Non-blocking)
fs.readdir(path, (err, files) => {
    if (err) {
        console.error('Error reading directory:', err);
        return;
    }

    console.log('Async Directory Contents:');
    files.forEach(file => {
        console.log(file);
    });
});

// ✅ Synchronous Way (Blocking)
try {
    const files = fs.readdirSync(path);
    console.log('\nSync Directory Contents:');
    files.forEach(file => {
        console.log(file);
    });
} catch (err) {
    console.error('Error reading directory:', err);
}
