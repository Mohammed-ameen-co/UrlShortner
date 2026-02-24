const express = require("express");
const router = express.Router();
const URL = require("../models/url");
const {requireLogin} = require("../middleware/auth")
const {getUser} = require("../service/auth")
//ye sab page jo server ki taraf se render honge
router.get("/",requireLogin, async (req, res) => {

  const decode = getUser(req.cookies.token);
  const urls = await URL.find({ createdBy: decode });
  return res.render("home", { urls });
});
router.get("/signup", (req, res) => {
  return res.render("signup");
});
router.get("/login", (req, res) => {
  return res.render("login");
});

module.exports = router;
