const mongoose = require("mongoose");
const connectionDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("connected DB");
    } catch (error) {
        console.log(error);
    }
}

module.exports = connectionDB