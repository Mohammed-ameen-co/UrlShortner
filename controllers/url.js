const { nanoid } = require("nanoid");
const URL = require("../models/url");
const {getUser} = require("../service/auth")

async function handleGenerateNewShortUrl(req, res) {//new short url generate karne ke liye post method
  const shortID = nanoid(8);//this line create a new short id
  const body = req.body;
  if (!body.url) return res.status(400).json({ error: "url is required" });
  const decode = getUser(req.cookies.token)
  await URL.create({//DB me store karne ke liye
    shortId: shortID,
    redirectUrl: body.url,
    visitHistory: [],
    createdBy: decode._id,
  });
  return res.redirect("/");// redirect to '/' path
}

async function handleGetShortUrl(req, res) {//get to short id in DB
  const shortId = req.params.shortId;
  const entry = await URL.findOneAndUpdate(
    {
      shortId,
    },
    {
      $push: {
        visitHistory: {
          timestamp: Date.now(),
        },
      },
    }
  );
  return res.redirect(entry.redirectUrl);//ye short id ko user dwara diye gaye url ke upar redirect karge 
}

async function handleGetAnalytics(req, res) {
  const shortId = req.params.shortId;//short id
  const result = await URL.findOne({ shortId });//short id ko DB me dhundhna
  
  //response me total clicks kitne baar us short id par click hua or or kis time par hua wo send kiya jayega
  return res.send({
    totalClicks: result.visitHistory.length,
    analytics: result.visitHistory,
  });
}

module.exports = {
  handleGenerateNewShortUrl,
  handleGetShortUrl,
  handleGetAnalytics,
};
