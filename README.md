# 📄 TCP PDF Server

A raw HTTP server built with Node.js TCP sockets (no Express!) that streams PDF files to browsers.

---

## 🚀 Quick Start

```bash
# 1. Add a PDF file named test.pdf to this directory
# 2. Run the server
node server.js

# 3. Visit in browser
http://localhost:4000
```

**Result**: Browser downloads the PDF file.

---

## 💡 What Does It Do?

This code builds an HTTP server from scratch using TCP sockets - showing how frameworks like Express work internally.

**Flow:**
```
Browser → TCP Connection → Send Headers → Stream PDF → Download
```

---

## 📖 Code Explained

### **1. Open File & Get Size**
```javascript
const fileHandle = await open("test.pdf");
const { size } = await fileHandle.stat();
const readStream = fileHandle.createReadStream();
```
Opens PDF and creates stream (memory-efficient for large files).

---

### **2. Send HTTP Headers**
```javascript
socket.write("HTTP/1.1 200 OK\n");                    // Status
socket.write("Content-Type: application/pdf\n");      // File type
socket.write(`Content-Length: ${size}\n`);            // File size
socket.write("Content-Disposition: attachment\n");    // Force download
socket.write("\n");                                   // Headers end
```

**Key Headers:**
- `Content-Type`: Tells browser it's a PDF
- `Content-Length`: Shows download progress
- `Content-Disposition: attachment`: Forces download (use `inline` to view in browser)

---

### **3. Stream File**
```javascript
readStream.pipe(socket);
```
Sends PDF in chunks (not all at once) - efficient for large files.

---

### **4. Event Listeners**
```javascript
readStream.on("end", () => console.log("File ended"));
socket.on("data", (chunk) => console.log(chunk.toString()));  // See HTTP request
socket.on("close", () => console.log("Client disconnected"));
socket.on("error", () => console.log("Client Lost"));
```

---

## 🎛️ Quick Customizations

**View PDF in browser (don't download):**
```javascript
socket.write("Content-Disposition: inline\n");
```

**Different file:**
```javascript
const fileHandle = await open("document.pdf");
```

**Change port:**
```javascript
server.listen(8080, "0.0.0.0", () => { ... });
```

---

## 🆚 vs Express

**This code:**
```javascript
socket.write("HTTP/1.1 200 OK\n");
socket.write("Content-Type: application/pdf\n");
readStream.pipe(socket);
```

**Express equivalent:**
```javascript
app.get('/', (req, res) => res.download('test.pdf'));
```

---

## 🧪 Test It

**Browser**: `http://localhost:4000`  
**cURL headers**: `curl -I http://localhost:4000`  
**cURL download**: `curl http://localhost:4000 -o file.pdf`

---

## 💡 What You Learn

- How HTTP works at TCP level
- Manual header construction
- File streaming vs loading
- Event-driven architecture

**This is how Express works under the hood!** 🚀
