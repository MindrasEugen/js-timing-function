const numero = document.querySelector("h1");

setInterval(() => {
    const casuale = Math.floor(Math.random() * 100000 + 1);
    numero.textContent = casuale;
}, 2000);