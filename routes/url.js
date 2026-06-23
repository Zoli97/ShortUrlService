// here i have the post route to be able to create a long or short URL
import express from "express";
import shortid from "shortid";
import validUrl from "valid-url";
import config from "config";
import UrlModel from "../models/Url.js";
import routerIndex from "./index.js";

const urlRouter = express.Router();

//*@route POST req /api/url/shorten - the endpoint to create a short url
//*@desc Create short url

urlRouter.post("/shorten", async (req, resp) => {
  const { longUrl } = req.body; //send some data and pull out
  const base_url = config.get("baseURL");

  //if the base url its not valid url - check base url
  if (!validUrl.isUri(base_url)) {
    return resp.status(401).json("Invalid base url !");
  }

  //create url code
  const urlCode = shortid.generate();

  //check the long url that sent in from the client - check long url
  if (validUrl.isUri(longUrl)) {
    //valid, look into db to see if that url is already there
    try {
      let url = await UrlModel.findOne({ longUrl }); //find one record from db and find it by longurl

      //if it found
      if (url) {
        resp.json(url); //and will send the url
      } else {
        //not found, construct the short url
        const shortUrl = base_url + "/" + urlCode;

        const url = new UrlModel({
          longUrl,
          shortUrl,
          urlCode,
          date: new Date(),
        }); //set that to new UrL to insert into db (create the instance)

        //save it
        await url.save();
        resp.json(url);
      }
    } catch (error) {
      console.error(error);
      resp.status(500).json("Server error !"); //from the server
    }
  } else {
    //not valid
    resp.status(401).json("Invalid long url !");
  }
});

export default urlRouter;
