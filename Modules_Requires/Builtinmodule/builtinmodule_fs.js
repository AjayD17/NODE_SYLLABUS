// Definition:
// (File System) is a built-in Node.js module that allows you to work with files and directories 
// on your computer — like reading, writing, creating, deleting, or updating files.

// Simple meaning:
// fs module → gives Node.js the power to handle files (File System operations).

// // Example 1: Write with nodejs:
// const fs = require('fs'); // fs = file system module
// fs.writeFileSync('test1.txt', 'Hello அஜய்'); // file creation
// console.log("File Created Successfully...")


// Example 2: Read with nodejs:
const files = require('fs');

// Create file
files.writeFileSync('test.txt', 'Hello Ajay');

// Read file content
const content = files.readFileSync('test.txt', 'utf8');  // Unicode Transformation Format – 8-bit
console.log("File content:", content);


