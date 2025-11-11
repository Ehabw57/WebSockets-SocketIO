const WebSocket = require("ws");

const wss = new WebSocket.Server({ port: 8080 });
console.log("Websocket is running on ws://localhost:8080");

wss.on("connection", (ws) => {
  console.log("New Client connected");
  ws.on("message", (message) => {
    try {
      const data = JSON.parse(message);
      if (data.type === "register") {
        ws.id = data.id;
        console.log(`A new client registerd ${ws.id}`);
      } else {
        console.log(`Received: ${data.message}`);
        wss.clients.forEach((client) => {
          if (client.id != ws.id) client.send(`${ws.id}: ${data.message}`);
        });
      }
    } catch {
      ws.send("Sorry invalid json fomarte");
    }
  });

  ws.on("close", () => {
    console.log(`${ws.id} disconnected`);
  });
});
