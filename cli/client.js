const WebSocket = require("ws");
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const ws = new WebSocket("ws://localhost:8080");

ws.on("open", () => {
  rl.question("Enter Your Name: ", (name) => {
    ws.send(JSON.stringify({ type: "register", id: name }));
    promptForMessage();
  });
});

ws.on("message", (message) => {
  console.log(`${message}`);
});

ws.on("error", (error) => {
  console.log("Websocket error:", error);
});

ws.on("close", () => {
  console.log("Disconnected from the server ");
  process.exit(0);
});

function promptForMessage() {
  rl.question("Enter a message:", (message) => {
    if (message.toLowerCase() === "exit") {
      ws.close();
      rl.close();
    }
    ws.send(JSON.stringify({type: 'message', message}));
    promptForMessage();
  });
}
