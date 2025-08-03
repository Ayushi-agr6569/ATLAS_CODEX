const express = require('express');
const axios = require('axios');
const router = express.Router();

const NASA_API_KEY = 'DDbEzQrlAzaIUzONUmtghDSAtur7DaXwztKUJqfF';

// 🚀 This route serves hardcoded quiz questions
router.get('/', (req, res) => {
  const quizQuestions = [
    {
      question: "What is the largest planet in our solar system?",
      options: ["Earth", "Mars", "Jupiter", "Saturn"],
      answer: "Jupiter"
    },
    {
      question: "Who was the first person to walk on the moon?",
      options: ["Buzz Aldrin", "Neil Armstrong", "Yuri Gagarin", "John Glenn"],
      answer: "Neil Armstrong"
    },
    {
      question: "What does NASA stand for?",
      options: [
        "National Aeronautics and Space Administration",
        "North American Space Association",
        "National Academy of Science and Aeronautics",
        "New Aeronautics and Space Agency"
      ],
      answer: "National Aeronautics and Space Administration"
    }
  ];

  res.json(quizQuestions);
});

// 🛰️ Original APOD route (optional, if still needed)
router.get('/apod', async (req, res) => {
  try {
    const response = await axios.get(`https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}`);
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching APOD:', error.message);
    res.status(500).json({ error: 'Failed to fetch APOD' });
  }
});

module.exports = router;

