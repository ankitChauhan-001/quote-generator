const quoteEl = document.getElementById("quote");
const authorEl = document.getElementById("author");
const newQuoteBtn = document.getElementById("newQuoteBtn");
const copyBtn = document.getElementById("copyBtn");
const shareBtn = document.getElementById("shareBtn");

const API_URL = "https://dummyjson.com/quotes/random";

let current = { text: "", author: "" };

// Fetch a random quote from the API using async/await
async function fetchQuote() {
  try {
    quoteEl.classList.add("fade");
    newQuoteBtn.disabled = true;

    const response = await fetch(API_URL);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    current = { text: data.quote, author: data.author };

    quoteEl.textContent = `\u201C${current.text}\u201D`;
    authorEl.textContent = `\u2014 ${current.author}`;
  } catch (error) {
    console.error("Failed to load quote:", error);
    quoteEl.textContent = "Couldn\u2019t load a quote. Check your connection and try again.";
    authorEl.textContent = "";
    current = { text: "", author: "" };
  } finally {
    quoteEl.classList.remove("fade");
    newQuoteBtn.disabled = false;
  }
}

function formattedQuote() {
  return `\u201C${current.text}\u201D \u2014 ${current.author}`;
}

function flash(btn, message) {
  const original = btn.textContent;
  btn.textContent = message;
  setTimeout(() => (btn.textContent = original), 1500);
}

// Copy to clipboard
async function copyQuote() {
  if (!current.text) return;
  try {
    await navigator.clipboard.writeText(formattedQuote());
    flash(copyBtn, "Copied!");
  } catch (error) {
    console.error("Copy failed:", error);
    flash(copyBtn, "Failed");
  }
}

// Share using the Web Share API, fall back to copying
async function shareQuote() {
  if (!current.text) return;
  try {
    if (navigator.share) {
      await navigator.share({ title: "Quotely", text: formattedQuote() });
    } else {
      await navigator.clipboard.writeText(formattedQuote());
      flash(shareBtn, "Link copied!");
    }
  } catch (error) {
    if (error.name !== "AbortError") console.error("Share failed:", error);
  }
}

newQuoteBtn.addEventListener("click", fetchQuote);
copyBtn.addEventListener("click", copyQuote);
shareBtn.addEventListener("click", shareQuote);

// Load a quote on page load
fetchQuote();
