console.log("Portfolio Loaded");


document.querySelectorAll(".project").forEach(card => {

    card.addEventListener("mouseover", () => {

        card.style.background = "#eee";

    });


    card.addEventListener("mouseout", () => {

        card.style.background = "white";

    });

});