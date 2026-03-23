const mongoose = require("mongoose")

const Note = require("../Schemas/notesSchemas")



const insertData = async (req, res, next) => {
    try {
        const { data } = req.body
        const newNote = new Note({
            note: data.note,
            category: data.category,
            priority: data.priority,
            status: data.status
        })

        await newNote.save()
        res.send("Data Added")
    } catch (e) {
        next(e)
    }
}

const getData = async (req, res, next) => {
    try {
        const data = await Note.find().skip(2).limit(2)
        res.send(data)
    } catch (e) {
        next(e)
    }
}

const updataData = async (req, res, next) => {
    try {
        const { category } = req.body
        await Note.updateOne({ category }, { $set: { category: "Wealth" } })
        res.send("Updated data")
    } catch (e) {
        next(e)
    }
}

const updataDataId = async (req, res, next) => {
    try {
        const { id } = req.params
        const data = req.body
        await Note.findByIdAndUpdate(id, data)
        res.send("Updated data")
    } catch (e) {
        next(e)
    }
}

const deleteData = async (req, res, next) => {
    try {
        const category = req.body
        await Note.deleteMany(category)
        res.send("Deleted data")
    } catch (e) {
        next(e)
    }
}

module.exports = { getData, insertData, updataData, updataDataId, deleteData }