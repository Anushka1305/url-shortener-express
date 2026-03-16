const express = require("express");

const app = express();
const PORT = 5000;

app.use(express.json());

let urlDatabase = {};

// Home route
app.get("/", (req, res) => {
  res.send("URL Shortener API Running");
});

// Create short URL
app.post("/shorten", (req, res) => {

  const originalUrl = req.body.url;

  const shortCode = Math.random().toString(36).substring(2,7);

  urlDatabase[shortCode] = originalUrl;

  res.json({
    shortUrl: `http://localhost:${PORT}/${shortCode}`
  });

});

// Redirect route
app.get("/:code", (req, res) => {

  const code = req.params.code;
  const originalUrl = urlDatabase[code];

  if(originalUrl){
    res.redirect(originalUrl);
  } else {
    res.status(404).send("URL not found");
  }

});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
    