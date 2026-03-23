const express = require("express")
const router = express.Router()
const { getData, postData, updateData, deleData } = require("../Controllers/controller")

router.get("/", getData)

router.post("/", postData)

router.put("/", updateData)

router.delete("/", deleData)

module.exports = router