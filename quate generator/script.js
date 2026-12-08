const quotes = {
    happy: [
        { text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
        { text: "The happiest people don't have the best of everything, they make the best of everything.", author: "Unknown" },
        { text: "Smile, it's free therapy.", author: "Douglas Horton" },
        { text: "Happiness is a direction, not a place.", author: "Sydney J. Harris" },
        { text: "Be happy for this moment. This moment is your life.", author: "Omar Khayyam" }
    ],
    sad: [
        { text: "The way sadness works is one of the strange riddles of the world.", author: "Lemony Snicket" },
        { text: "Tears are words that need to be written.", author: "Paulo Coelho" },
        { text: "Sadness flies away on the wings of time.", author: "Jean de La Fontaine" },
        { text: "It's okay to feel sad. It's okay to cry. Just don't give up.", author: "Unknown" },
        { text: "After a storm comes a calm.", author: "Matthew Henry" }
    ],
    motivated: [
        { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
        { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
        { text: "The future belongs to those who believe in the beauty of their dreams.", author: "Eleanor Roosevelt" },
        { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
        { text: "The best way to predict the future is to create it.", author: "Peter Drucker" }
    ],
    love: [
        { text: "Love is not about how many days, months, or years you have been together. Love is about how much you love each other every single day.", author: "Unknown" },
        { text: "Where there is love there is life.", author: "Mahatma Gandhi" },
        { text: "Love is composed of a single soul inhabiting two bodies.", author: "Aristotle" },
        { text: "The best thing to hold onto in life is each other.", author: "Audrey Hepburn" },
        { text: "Love recognizes no barriers.", author: "Maya Angelou" }
    ],
    wisdom: [
        { text: "The only true wisdom is in knowing you know nothing.", author: "Socrates" },
        { text: "Knowledge speaks, but wisdom listens.", author: "Jimi Hendrix" },
        { text: "Wisdom is not a product of schooling but of the lifelong attempt to acquire it.", author: "Albert Einstein" },
        { text: "The wise man does at once what the fool does finally.", author: "Niccolò Machiavelli" },
        { text: "Wisdom begins in wonder.", author: "Socrates" }
    ],
    anxious: [
        { text: "Anxiety is like a rocking chair. It gives you something to do, but it doesn't get you very far.", author: "Jodi Picoult" },
        { text: "You don't have to control your thoughts. You just have to stop letting them control you.", author: "Dan Millman" },
        { text: "The way out of your comfort zone is through it.", author: "Robert Kiyosaki" },
        { text: "Peace begins with a smile.", author: "Mother Teresa" },
        { text: "Breathe. Let go. And remind yourself that this very moment is the only one you know you have for sure.", author: "Oprah Winfrey" }
    ]
};

document.getElementById('generate-btn').addEventListener('click', function() {
    const mood = document.getElementById('mood-select').value;
    const quoteDisplay = document.getElementById('quote-display');
    const quoteText = document.getElementById('quote-text');
    const quoteAuthor = document.getElementById('quote-author');

    if (!mood) {
        alert('Please select a mood first!');
        return;
    }

    const moodQuotes = quotes[mood];
    const randomQuote = moodQuotes[Math.floor(Math.random() * moodQuotes.length)];

    quoteText.textContent = `"${randomQuote.text}"`;
    quoteAuthor.textContent = `- ${randomQuote.author}`;

    quoteDisplay.classList.add('show');
});
