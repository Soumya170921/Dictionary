import express from "express";
import cors from "cors";
import morgan from "morgan";
import dictionaryRoutes from "./routes/dictionary.js";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Root route
app.get("/", (req, res) => {
  res.send("Welcome to the Dictionary API! Use /api/dictionary/:word to search.");
});

// Dictionary routes
app.use("/api/dictionary", dictionaryRoutes);

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
