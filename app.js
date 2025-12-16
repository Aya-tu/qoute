

let quoteText = document.querySelector(".qoute > p");
let quoteAuthor = document.querySelector("blockquote p");
let copyQouteBtn = document.querySelector(".buttons button:first-child");
let newQouteBtn = document.querySelector(".buttons button:last-child");


function getRandomQuote() {
    fetch("https://dummyjson.com/quotes/random")
        .then(res => res.json())
        .then(data => {
            quoteText.textContent = data.quote;
            quoteAuthor.textContent = `— ${data.author}`;
        })
        .catch(() => {
            quoteText.textContent = "😢 Failed to load quote try again later...";
            quoteAuthor.textContent = "";
        });
}


getRandomQuote();


newQouteBtn.addEventListener("click", getRandomQuote);


copyQouteBtn.addEventListener("click", () => {
    let text = `${quoteText.textContent} ${quoteAuthor.textContent}`;
    navigator.clipboard.writeText(text);

    copyQouteBtn.textContent = "Copied!";

    setTimeout(() => {
        copyQouteBtn.textContent = "Copy Qoute";
    }, 3500);
});
