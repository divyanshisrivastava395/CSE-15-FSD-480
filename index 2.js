// console.log("hello World");
// console.log("3+6 = " + (3 + 6));
// console.log("This is a simple JavaScript program");
// console.log("Goodbye!");
// console.error("This is an error message");
// console.warn("This is a warning message");
// console.info("This is an information message");
// console.debug("This is a debug message");
// console.log(process.platform);
// console.log(global.Lnumber);
// global.Lnumber="51";
// console.log(global.Lnumber);
// process.on('exit', function () {
//     console.log('good!')
// })
// process.on('exit',function(){}
// )
// const{EventEmitter}=require('events');

// const eventEmitter=new EventEmitter();

// eventEmitter.on('lunch', () =>{
//     console.log('welcome')
// });
// eventEmitter.emit('lunch');
const shyam = require("./text.js");
console.log("hello",shyam)

const addition=require("./addition");
console.log(addition(4,5));

const sub=require("./sub");
console.log(sub(23,7));