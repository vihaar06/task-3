
let images = [
    "https://picsum.photos/400/250?random=1",
    "https://picsum.photos/400/250?random=2",
    "https://picsum.photos/400/250?random=3"
];

let index = 0;

function nextImage() {
    index = (index + 1) % images.length;
    document.getElementById("carouselImage").src = images[index];
}

function prevImage() {
    index = (index - 1 + images.length) % images.length;
    document.getElementById("carouselImage").src = images[index];
}
async function getJoke() {
    let response = await fetch("https://official-joke-api.appspot.com/random_joke");
    let data = await response.json();

    document.getElementById("joke").textContent =
        data.setup + " 🤔 " + data.punchline;
}
