// Grab URL parameters
const params = new URLSearchParams(window.location.search);

// Get the parameters from the URL, and provide default values if they're missing

const movie = params.get("movie") || "Not Provided";

const tickets = parseInt(params.get("tickets")) || 0;
const price = parseFloat(params.get("price")) || 0.0;
const total = tickets * price;

// Insert into page

document.getElementById("movie").textContent = movie;

document.getElementById("tickets").textContent = tickets;
document.getElementById("price").textContent = price.toFixed(2);
document.getElementById("total").textContent = total.toFixed(2);
