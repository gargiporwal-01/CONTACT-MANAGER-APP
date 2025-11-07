const mongoose = require("mongoose");

const connectDb = async () => {
    try {
        const connect = await mongoose.connect(process.env.CONNECTION_STRING);
        console.log(
            "Database connected: ",
            connect.connection.host,
            connect.connection.name
        );

    } catch (err) {
        console.log(err);
        process.exit(1); //this immediately stops the Node.js process, meaning your app will shut down instead of running without a database connection.
    }
};

module.exports = connectDb;