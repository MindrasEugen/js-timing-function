const orario = document.querySelector("#orario");

setInterval(() => {
    orario.textContent = new Date().toLocaleTimeString();
}, 1000);