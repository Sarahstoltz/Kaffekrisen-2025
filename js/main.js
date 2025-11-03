// document.querySelector("#hotspotBtnHead").addEventListener("click", updateInfoboxHead);

function updateInfoboxHead() {
    console.log("updateInfoHead");
    document.querySelector(".info-text .placeholder").textContent="Dejligt";
    document.querySelector("#efficiency").textContent = "Her er info omrkring sure kontorarbejdere uden kaffe"
    document.querySelector("#requirement").textContent = "Her er mere info omrkring sure kontorarbejdere uden kaffe"
}

document.querySelector("#hotspot-kop").addEventListener("click", updateInfoboxHead);
// document.querySelector("#kaffeknap").addEventListener("click", updateInfoboxHead);


document.querySelector("#hotspot-øjne").addEventListener("click", updateInfoboxHead);

document.querySelector("#hotspot-øre").addEventListener("click", updateInfoboxHead);
