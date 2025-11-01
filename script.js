const quotes = [
    {
        quote: "Indeed, Allah is with the patient.",
        author: "Quran 2:153"
    },
    {
        quote: "The best among you are those who learn the Qur'an and teach it.",
        author: "Prophet Muhammad ﷺ"
    },
    {
        quote: "And We have not sent you, [O Muhammad], except as a mercy to the worlds.",
        author: "Quran 21:107"
    },
    {
        quote: "Do not lose hope, nor be sad.",
        author: "Quran 3:139"
    },
    {
        quote: "The strong believer is better and more beloved to Allah than the weak believer.",
        author: "Prophet Muhammad ﷺ"
    },
    {
        quote: "And whoever puts their trust in Allah, He will suffice him.",
        author: "Quran 65:3"
    }
];

const quoteText = document.getElementById("quote");
const quoteAuthor = document.getElementById("author");
const tweetBtn = document.getElementById("tweet-quote");

function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    quoteText.innerText = `"${quotes[randomIndex].quote}"`;
    quoteAuthor.innerText = `— ${quotes[randomIndex].author}`;
    
    const tweetURL = `https://twitter.com/intent/tweet?text=${encodeURIComponent('"' + quotes[randomIndex].quote + '" — ' + quotes[randomIndex].author)}`;
    tweetBtn.href = tweetURL;
}

document.getElementById("new-quote").addEventListener("click", generateQuote);
