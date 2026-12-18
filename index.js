import { WebSocketServer, createWebSocketStream } from "ws";
import net from "node:net";
import { pipeline } from "node:stream";

new WebSocketServer({ port: process.env.PORT || 8080 }).on(
  "connection",
  (ws) => {
    ws.on("error", Function.prototype);
    const duplex = createWebSocketStream(ws);
    const socket = net.connect({
      host: "104.16.0.0",
      port: 443,
      noDelay: true,
    });
    socket.on("error", Function.prototype);
    socket.setTimeout(30000, () => socket.destroy());
    const callback = () => {
      duplex.destroy();
      socket.destroy();
    };
    pipeline(duplex, socket, callback);
    pipeline(socket, duplex, callback);
  },
);
