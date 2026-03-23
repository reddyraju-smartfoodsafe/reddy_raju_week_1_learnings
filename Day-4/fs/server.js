const express = require("express")
const notesRoutes = require("./Routes/notesRoutes")

const app = express()
app.use(express.json())
app.use(express.static("public"))
app.use("/notes", notesRoutes)



app.use((err, req, res, next) => {
    res.status(500).json({
        message: err.message
    });
});

app.listen(3000, () => console.log("Server running on port 3000"));
