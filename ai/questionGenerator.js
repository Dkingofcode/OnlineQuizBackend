const axios = require('axios');

exports.generateQuestions = async ({
  topic,
  difficulty,
  count
}) => {
  const prompt = `
Generate ${count} multiple-choice quiz questions.

Topic: ${topic}
Difficulty: ${difficulty}

Rules:
- Each question must have exactly 4 options
- Only ONE correct answer
- Return JSON only

JSON format:
[
  {
    "question": "",
    "options": ["", "", "", ""],
    "correctIndex": 0
  }
]
`;

  const response = await axios.post(
    process.env.AI_API_URL,
    {
      model: "gpt-4",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.AI_API_KEY}`
      }
    }
  );

  return JSON.parse(response.data.choices[0].message.content);
};
