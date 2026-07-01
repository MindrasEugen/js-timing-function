const testo = document.querySelector("#testo");

testo.style.display = "none";

setTimeout(() => {
    testo.style.display = "block";
    testo.style.color = "red";
    testo.style.fontSize = "20px";
    testo.textContent = "Sono tre secondi in ritardo!"
}, 3000);