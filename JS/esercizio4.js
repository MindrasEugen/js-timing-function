const btn = document.querySelector("#redirect");
const msg = document.querySelector("#messaggio");

btn.addEventListener("click", () => {

    msg.style.color = "red";
    msg.style.fontSize = "30px";
    msg.style.fontWeight = "bold";
    msg.textContent = "Questa pagina e compromessa!! Verrai reindirizzato su una pagina sicura in 3 secondi...";

    setTimeout(() => {
        location.reload();
    }, 3000);
});
