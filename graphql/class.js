// // Using Node.js's built-in events module, zreate an EventEmitter. Register multiple listeners for a response emen then exit this event by passing name and id as erguments and display them in the console

// const EventEmitter = require("events");

// const emitter = new EventEmitter();

// // Listener 1
// emitter.on("response", (name, id) => {
//     console.log(`Listener 1: Name = ${name}, ID = ${id}`);
// });

// // Listener 2
// emitter.on("response", (name, id) => {
//     console.log(`Listener 2: Name = ${name}, ID = ${id}`);
// });

// // Emit the event with arguments
// emitter.emit("response", "Divyanshi", 101);


//Using Node.js's built-in http module, create an HTTP server that runs on port 3000 and returns a JSON response for every request containing id: 1 and name: "laptop"


const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ id: 1, name: "laptop" }));
});

server.listen(3000, () => {
    console.log('Server running on port 3000');
});
















