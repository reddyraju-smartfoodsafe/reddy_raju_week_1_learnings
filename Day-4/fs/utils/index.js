const fs = require("fs")
const path = require("path")


const filePath = path.join(__dirname, "notes.json")
const LoadData = () => {
    try {
        const data = fs.readFileSync(filePath)
        return JSON.parse(data)
    } catch (e) {
        return []
    }
}

const saveFiles = (updatedArray) => {
    fs.writeFileSync(filePath, JSON.stringify(updatedArray))
    console.log("Data Updated")
}


const SaveData = (note) => {
    const fileArray = LoadData()
    fileArray.push(note)
    saveFiles(fileArray)
}

const deleteData = (data) => {
    const preData = LoadData()
    const index = preData.indexOf(data)
    if (index !== -1) {
        preData.splice(index, 1)
    }
    // const updatedData = preData.filter(each => each !== data)
    saveFiles(preData)
}

const updateData = (fromData, toData) => {
    const preData = LoadData()
    const index = preData.indexOf(fromData)
    if (index !== -1) {
        preData.splice(index, 1, toData)
    }

    saveFiles(preData)

}
let value2;
const command = process.argv[2];
const value = process.argv[3];
if (command === "update") {
    value2 = process.argv[4];
}

// switch (command) {
//     case "add":
//         SaveData(value)
//         break;
//     case "update":
//         updateData(value, value2)
//         break;
//     case "delete":
//         deleteData(value)
//         break;
//     default:
//         console.log(JSON.parse(fs.readFileSync(filePath)))
//         break;
// }

module.exports = { LoadData, saveFiles }