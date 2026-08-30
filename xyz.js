const fs=require("fs");
//Write
fs.writeFileSync("data.txt","Hello Student");

console.log(fs.readFileSync("data.txt","utf-16le"));
// Read
fs.appendFileSync("data.txt","Welcome to");
// Read Updated Data
console.log(fs.readFileSync("data.txt","utf"));
//Delete
fs.unlinkSync("data.txt");
