// all the short urls i need to have them work, need to redirect to long url
import express from "express";
import UrlModel from "../models/Url.js";

const routerIndex = express.Router();

//*@route GET /:code
//*@desc Redirect to long original url
// check to see if there is a url with tthat code
routerIndex.get("/:code", async (req, resp) => {
  try {
    const url = await UrlModel.findOne({ urlCode: req.params.code }); //WHATEVER PASSED HERE i can get with req, match that code to find the url

    if (url) {
      return resp.redirect(url.longUrl); //redirect
    } else {
      return resp.status(400).json("No url found !");
    }
  } catch (error) {
    console.error(error);
    resp.status(500).json("Server error !");
  }
});

export default routerIndex;
