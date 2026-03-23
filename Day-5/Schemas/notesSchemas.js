const mongoose = require("mongoose")

const noteSchema = new mongoose.Schema({
    note: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        trim: true
    }
    ,
    priority: {
        type: String,
        required: true,
        enum: ["Low", "High", "Medium"]
    },
    status: {
        type: String,
        enum: ['in-progress', "pending", "completed"],
        default: "pending"
    },

}, {
    timestamps: true
})

const Note = mongoose.model("notes", noteSchema)

module.exports = Note