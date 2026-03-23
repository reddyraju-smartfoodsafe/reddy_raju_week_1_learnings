const express = require("express")

const router = express.Router()

const { getData, updataData, updataDataId, deleteData, insertData } = require("../Controllers.js/controller");

router.get("/", getData);
router.put("/", updataData);
router.put("/:id", updataDataId)
router.delete("/", deleteData)
router.post("/", insertData)

module.exports = router