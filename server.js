const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");

const app = express();
app.use(cors());
app.use(express.json());

// 1. CONNECT MONGODB
mongoose
  .connect(
    "mongodb+srv://dipak123:EL85NUqTxPp1SIJj@dipak.tjfqsnb.mongodb.net/shopifyform"
  )
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// 2. MULTER - IMAGE UPLOAD SETTINGS
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// 3. SCHEMA
const formSchema = new mongoose.Schema({
  name: String,
  email: String,
  number: String,
  address: String,
  message: String,
  image: Buffer,
  imageType: String,
});

const Form = mongoose.model("FormData", formSchema);

// 4. POST API (Form Submit + Image Upload)
app.post("/submit-form", upload.single("image"), async (req, res) => {
  const form = new Form({
    name: req.body.name,
    email: req.body.email,
    number: req.body.number,
    address: req.body.address,
    message: req.body.message,
    image: req.file ? req.file.buffer : null,
    imageType: req.file ? req.file.mimetype : null,
  });

  await form.save();

  res.json({ message: "Form submitted successfully!" });
});

// 5. SERVER RUN
app.listen(5000, () => console.log("Server running on http://localhost:5000"));
