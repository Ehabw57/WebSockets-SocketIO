const webSocket = require("ws");

const wss = new webSocket.Server({ port: 8080 , host: "0.0.0.0"});

wss.on("connection", (ws) => {
  console.log("New client connected");

  ws.on("message", (data) => {
    console.log(`Received message: ${data}`);
    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === webSocket.OPEN)
        client.send(data.toString());
    });
  });

  ws.on("close", (_) => {
    console.log("A client disconnected");
  });
});
