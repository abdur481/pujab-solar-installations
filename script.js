const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

/* PRODUCT FILTER FUNCTION */
function filterProducts() {

    let filter = searchInput.value.toLowerCase().trim();

    let cards = document.querySelectorAll(".card");

    cards.forEach(function(card) {

        let cardText = card.innerText.toLowerCase();

        /* AGAR SEARCH EMPTY HO */
        if (filter === "") {

            card.style.display = "block";

        } 
        /* AGAR TEXT MATCH KARE */
        else if (cardText.includes(filter)) {

            card.style.display = "block";

        } 
        /* AGAR MATCH NA KARE */
        else {

            card.style.display = "none";

        }

    });

}

/* BUTTON CLICK */
searchBtn.addEventListener("click", function () {

    /* PRODUCTS SECTION PAR LE JAYE */
    document.getElementById("popular").scrollIntoView({
        behavior: "smooth"
    });

    filterProducts();

});

/* LIVE SEARCH WITHOUT SCROLL */
searchInput.addEventListener("keyup", filterProducts);