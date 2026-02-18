const express = require("express")
const http = require("http")
const cors = require("cors")
const { Server } = require("socket.io")

const app = express()
const server = http.createServer(app)
const io = new Server(server, {
  cors: { origin: "*" }
})

app.use(cors())
app.use(express.json())
app.use("/upload", express.static("upload"))

const photoRouter = require("./router/photo.routes")
app.use("/photos", photoRouter(io))

io.on("connection", (socket) => {
  console.log("Client connected")
})

server.listen(4000, () => {
  console.log("Server 4000 portda ishlayapti")
})