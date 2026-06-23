import mongoose from "mongoose";

//create a schema
const urlSchema = new mongoose.Schema({
  urlCode: String,
  longUrl: String,
  shortUrl: String,
  date: { type: String, default: () => new Date().toISOString() },
});

//export it
const UrlModel = mongoose.model("Url", urlSchema);
export default UrlModel;
