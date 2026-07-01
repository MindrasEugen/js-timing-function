const titolo = document.querySelector("h1");

setInterval(() => {
    if (titolo.style.color === "red") {
        titolo.style.color = "blue";
    } else if (titolo.style.color === "blue") {
        titolo.style.color = "green";
    } else if (titolo.style.color === "green") {
        titolo.style.color = "orange";
    } else if (titolo.style.color === "orange") {
        titolo.style.color = "yellow";
    } else {
        titolo.style.color = "red";
    }
}, 500);