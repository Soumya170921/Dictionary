import axios from "axios";

const cache = {}; // simple in-memory cache (can replace with Redis)

export const searchWord = async (req, res) => {
  const { word } = req.params;

  if (!word || word.trim() === "") {
    return res.status(400).json({ error: "Please provide a valid word." });
  }

  // Check cache
  if (cache[word]) {
    return res.json({ source: "cache", data: cache[word] });
  }

  try {
    const response = await axios.get(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`
    );

    cache[word] = response.data; // Save to cache
    res.json({ source: "api", data: response.data });
  } catch (error) {
    res.status(404).json({ error: "Word not found" });
  }
};
