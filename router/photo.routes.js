const express = require("express")
const router = express.Router()
const upload = require("../middlware/upload.js")
const controller = require("../controller/photo.controller")

module.exports = (io) => {

  router.post("/", upload.single("image"), (req, res) =>
    controller.createPhoto(req, res, io)
  )

  router.get("/", controller.getAllPhotos)

  router.put("/:id", upload.single("image"), (req, res) =>
    controller.updatePhoto(req, res, io)
  )

  router.delete("/:id", (req, res) =>
    controller.deletePhoto(req, res, io)
  )

  return router
}