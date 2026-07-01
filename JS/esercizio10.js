
const body = document.querySelector("body");

setInterval(() => {
    const colore = `rgb(
        ${Math.floor(Math.random() * 256)},
        ${Math.floor(Math.random() * 256)},
        ${Math.floor(Math.random() * 256)}
    )`;

    body.style.backgroundColor = colore;

}, 2500);