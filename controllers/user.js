const User = require("../models/user");
const bcrypt = require("bcrypt");
const {setUser} = require("../service/auth");


async function handleCreateUser(req, res) {
  const { name, email, password } = req.body; //request body se name, email, password liya gaya

  //password ko bcrypt se hash kiya
  const hashPassword = await bcrypt.hash(password, 10);
  await User.create({
    //new DB create karne ke liye
    name,
    email,
    password: hashPassword, //hash password stor to DB
  });
  return res.redirect("/login"); //user create hone ke baad logine par redirect hoga
}

async function handleLoginUser(req, res) {
  const { email, password } = req.body; //user se email,password liya gaya
  const user = await User.findOne({ email }); //DB me email ko find kiya
  if (!user)
    return res.render("login", {
      error: "invalid email",
    });
  const ok = await bcrypt.compare(password, user.password); //user ne diya hua password or DB me save hash password ka comparison
  if (!ok) {
    return res.render("login", {
      error: "Invalid Password",
    });
  }



  const token = setUser(user);
  res.cookie("token",token);

  return res.redirect("/"); //home page par redirect
}

module.exports = {
  handleCreateUser,
  handleLoginUser,
};
