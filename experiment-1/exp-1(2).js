//Simulate DOM like event handling in Node.js using events

const EventEmitter = require("events");

const button = new EventEmitter();

button.on("click", () => {
    console.log("Button clicked");
});

button.on("mouseover", () => {
    console.log("Mouse over button");
});

button.emit("click");
button.emit("mouseover");