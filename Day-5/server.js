const mongoose = require("mongoose")
const express = require("express")
const router = require("./Routes/routes")
const app = express()


const connectDB = async () => {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/noteDB")
        console.log("DB connected")
    } catch (e) {
        console.log(e)
    }

}
connectDB()
app.use(express.json())
app.use("/notes", router)

app.use((error, req, res, next) => {
    res.send(error.message)

})

app.listen(3000)