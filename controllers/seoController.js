import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

export const analyzeText = async (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Text input is required." });
  }

  try {
    const response = await axios.post(
      "https://api.textrazor.com/",
      `text=${encodeURIComponent(text)}&extractors=entities,topics,words,phrases,dependency-trees`,
      {
        headers: {
          "x-textrazor-key": process.env.TEXTRAZOR_API_KEY,
          "Content-Type": "application/x-www-form-urlencoded"
        }
      }
    );

    const data = response.data.response;

    const keywords = (data.topics || [])
      .sort((a, b) => b.score - a.score)
      .map((topic) => topic.label);

    const suggestions = (data.entities || [])
      .map((e) => e.entityId)
      .filter(Boolean)
      .slice(0, 5);

    res.json({
      readability: "Coming Soon", // You can integrate this later with a readability library or API
      keywords,
      suggestions
    });
  } catch (error) {
    console.error("TextRazor API Error:", error.message);
    res.status(500).json({
      error: "SEO analysis failed",
      details: error.response?.data || error.message
    });
  }
};
