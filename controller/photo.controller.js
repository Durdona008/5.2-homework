const fs = require("fs")
const { v4: uuidv4 } = require("uuid")

const readData = () => {
  if (!fs.existsSync("data.json")) {
    fs.writeFileSync("data.json", "[]")
  }
  return JSON.parse(fs.readFileSync("data.json"))
}

const writeData = (data) => {
  fs.writeFileSync("data.json", JSON.stringify(data, null, 4))
}

exports.createPhoto = (req, res, io) => {
  const data = readData()

  const newPhoto = {
    id: uuidv4(),
    title: req.body.title,
    category: req.body.category,
    image: req.file.filename
  }

  data.push(newPhoto)
  writeData(data)

  io.emit("newPhoto", newPhoto)

  res.status(201).json(newPhoto)
}

exports.getAllPhotos = (req, res) => {
  res.json(readData())
}

exports.updatePhoto = (req, res, io) => {
  let data = readData()
  const index = data.findIndex(p => p.id === req.params.id)

  if (index === -1)
    return res.status(404).json({ message: "Not found" })

  if (req.file) {
    data[index].image = req.file.filename
  }

  data[index].title = req.body.title || data[index].title
  data[index].category = req.body.category || data[index].category

  writeData(data)

  io.emit("updatePhoto", data[index])

  res.json(data[index])
}

exports.deletePhoto = (req, res, io) => {
  let data = readData()
  const photo = data.find(p => p.id === req.params.id)

  if (!photo)
    return res.status(404).json({ message: "Not found" })

  fs.unlinkSync(`upload/image${photo.image}`)

  const filtered = data.filter(p => p.id !== req.params.id)
  writeData(filtered)

  io.emit("deletePhoto", req.params.id)

  res.json({ message: "Deleted" })
}