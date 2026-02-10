import axios from "axios";

export async function askAI(question) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_KEY}`;

  const res = await axios.post(url, {
    contents: [
      {
        parts: [
          { text: question + " Answer in one word only." }
        ]
      }
    ]
  });

  return res.data.candidates[0].content.parts[0].text.trim();
}
