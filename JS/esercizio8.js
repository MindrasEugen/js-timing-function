const barra = document.querySelector(".progress-bar");
let larghezza = 0;

const animazione = setInterval(() => {
    if (larghezza < 100) {
        larghezza++;
        barra.style.width = larghezza + "%";
        barra.textContent = "caricamento al:" + larghezza + "%";
    } else {
        clearInterval(animazione);

    }
}, 500);