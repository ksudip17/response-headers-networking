import { open } from "node:fs/promises";
import net from "node:net";

const server = net.createServer(async (socket) => {
  const fileHandle = await open("test.pdf");
  const { size } = await fileHandle.stat();
  const readStream = fileHandle.createReadStream();

  socket.write("HTTP/1.1 200 OK\n");
  socket.write("Content-Type: application/pdf\n");
  socket.write(`Content-Length: ${size}\n`);
  socket.write("Content-Disposition: attachment\n");
  // socket.write("Content-Disposition: inline\n");  -- to view file in the browser
  socket.write("\n");

  readStream.pipe(socket);

  readStream.on("end", () => {
    console.log("File ended");
  });

  socket.on("data", (chunk) => {
    console.log(chunk.toString());
  });

  socket.on("close", () => {
    console.log(socket.remoteAddress, ": Client disconnected");
  });

  socket.on("error", () => {
    console.log("Client Lost");
  });

  console.log("Client Connected", socket.remoteAddress);
});

server.listen(8080, "0.0.0.0", () => {
  console.log("Server started on port 8080");
});