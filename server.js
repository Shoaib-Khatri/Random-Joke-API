const express = require("express");
const PORT = process.env.PORT || 3000;
const app = express();
app.use(express.json());
const jokes = require("./data/jokes.json").jokes;

// GET ALL JOKES
app.get("/", (req, res) => {
  res.status(200).json(jokes);
});

// GET RANDOM JOKES
app.get("/joke", (req, res) => {
  const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
  res.status(200).json(randomJoke);
});

// GET JOKE BY ID (1-150)
app.get("/joke/:id", (req, res) => {
  const joke = jokes.find((p) => p.id === Number(req.params.id));
  if (!joke) {
    res.status(404).json({ message: "Joke Not Found" });
  }
  res.status(200).json(joke);
});

app.listen(PORT, () => {
  console.log(`Server Started on http://localhost:${PORT}`);
});
