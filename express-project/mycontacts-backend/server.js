const express = require("express");
const errorHandler = require("./middleware/errorhandler");
const connectDb = require("./config/dbConnection");
const dotenv = require("dotenv").config();

connectDb();
const app = express();

const port = process.env.PORT || 5000;

app.use(express.json()); // parse the data stream receive from client from server side
app.use("/api/contacts", require("./routes/contactRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use(errorHandler); // middleware use

app.listen(port, ()=> {
    console.log(`Server running at port ${port}`);  
})


//CONTACT MANAGER APP
// Authentication
// express async handler
// req body, req params