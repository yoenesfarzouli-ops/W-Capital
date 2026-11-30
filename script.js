/* =========================
   MOBILE MENU
========================= */

function toggleMenu() {
    const nav = document.getElementById("nav");

    if (nav) {
        nav.classList.toggle("active");
    }
}


/* =========================
   PROPERTY SEARCH
========================= */
function searchProperty() {

    const interest = document.getElementById("interest");
    const type = document.getElementById("type");
    const location = document.getElementById("location");

    const selectedInterest = interest ? interest.value.toLowerCase() : "buy";
    const selectedType = type ? type.value : "";
    const selectedLocation = location ? location.value : "";

    let targetPage = "buy.html";

    if (selectedInterest.includes("rent")) {
        targetPage = "rent.html";
    }

    const params = new URLSearchParams();

    params.set("type", selectedType);
    params.set("location", selectedLocation);

    window.location.assign(targetPage + "?" + params.toString());
}

/* =========================
   CONTACT FORM
========================= */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;

        const emailAddress = document.getElementById("email").value;

        const subject = document.getElementById("subject").value;

        const message = document.getElementById("message").value;

        const email = "Walid.alzarooni@gmail.com";

        const body =
            "Name: " + name + "\n" +
            "Email: " + emailAddress + "\n" +
            "Interest: " + subject + "\n\n" +
            "Message:\n" + message;

        window.location.href =
            "mailto:" + email +
            "?subject=" + encodeURIComponent("Website Enquiry: " + subject) +
            "&body=" + encodeURIComponent(body);

    });

}


/* =========================
   CLOSE MOBILE MENU
========================= */

document.querySelectorAll("#nav a").forEach(link => {

    link.addEventListener("click", () => {

        const nav = document.getElementById("nav");

        if (nav) {
            nav.classList.remove("active");
        }

    });

});