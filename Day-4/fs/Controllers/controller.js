const { LoadData, saveFiles } = require("../utils/index")

const getData = (req, res) => {
    try {
        const data = LoadData();

        res.status(200).send(data)
    } catch (e) {
        next(e)
    }


}

const postData = (req, res) => {
    try {
        const { note } = req.body

        if (note) {
            const predata = LoadData();
            predata.push(note)
            saveFiles(predata)
            res.status(200).send("Notes added")
        } else {
            res.status(500).send("Notes not found")
        }
    } catch (e) {
        next(e)
    }
}

const updateData = (req, res) => {
    try {
        const data = req.body
        const { note1, notes2 } = data
        if (note1 && notes2) {
            const predata = LoadData();
            const index = predata.indexOf(note1)
            if (index !== -1) {
                predata[index] = notes2
            }

            saveFiles(predata)
            res.status(200).send("Notes Updated")
        } else {
            res.status(500).send("Notes not found")
        }
    } catch (e) {
        next(e)
    }
}

const deleData = (req, res) => {
    try {
        const { note } = req.body

        if (note) {
            const predata = LoadData();
            const index = predata.indexOf(note)
            if (index !== -1) {
                predata.splice(index, 1)
            }

            saveFiles(predata)
            res.status(200).send("Notes Deleted")
        } else {
            res.status(500).send("Notes not found")
        }
    } catch (e) {
        next(e)
    }
}

module.exports = { getData, postData, updateData, deleData }
