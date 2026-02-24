const express = require("express"); //import express
const path = require("path"); //import path for view engine
const dotenv = require("dotenv");
dotenv.config();

const cookieParser = require("cookie-parser");

const { connectMongoDb } = require("./connect"); //DB connect local function
const staticRouter = require("./routes/staticRouter"); //static router
const urlRouter = require("./routes/url"); //url router
const userRouter = require("./routes/user"); //user router

const app = express();
const PORT = 4000 || process.env.PORT; //port

connectMongoDb("mongodb://localhost:27017/url-shortener").then(() =>
  //ye function hume DB se connect karwata hai
  console.log("Mongo Db connected"),
);

//view engine ko set kiya gaya
app.set("view engine", "ejs");
app.set("views", path.resolve("./views")); //iske proper path par

app.use(express.json()); //middleware
app.use(express.urlencoded()); //middleware
app.use(cookieParser());

//all of the routes
app.use("/url", urlRouter); //url route
app.use("/user", userRouter); //user route for create and login user
app.use("/", staticRouter); // static route use to server site rendering

//server ko run karne ke liye listen clouser
app.listen(PORT, () => {
  console.log(`Server is running ${PORT}`);
});
