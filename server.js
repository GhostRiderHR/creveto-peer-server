const { PeerServer } = require("peer");

const server = PeerServer({
  port: process.env.PORT || 9000,
  path: "/peerjs",
  proxied: true,
  allow_discovery: false
});

server.on("connection", client => {
  console.log("Peer connected:", client.getId());
});

server.on("disconnect", client => {
  console.log("Peer disconnected:", client.getId());
});