function performSearch() {
    const query = document.querySelector('.search-bar').value;
    window.location.href = https://www.google.com/search?q=${encodeURIComponent(query)};
}

function performFeelingLucky() {
    const query = document.querySelector('.search-bar').value;
    window.location.href = https://www.google.com/search?btnI&q=${encodeURIComponent(query)};
