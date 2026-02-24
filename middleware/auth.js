function requireLogin(req, res, next) {//ye middleware check karega ki user login hai ya nahi
  if (!req.cookies.token) {
    return res.redirect("/login");
  }
  next();
}


module.exports = { requireLogin };
