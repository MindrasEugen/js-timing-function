const btn = document.querySelector("#Btn");
const avviso = document.querySelector("#avviso");

btn.addEventListener("click", () => {


    avviso.textContent = "Caricamento in corso...";
    avviso.style.color = "orange";
    avviso.style.fontSize = "24px";
    avviso.style.fontWeight = "bold";

    setTimeout(() => {
        avviso.textContent = "Caricamento completato!";
        avviso.style.color = "green";
    }, 3000);
});