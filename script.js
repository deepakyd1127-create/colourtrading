// ============================
// Meta Pixel Lead Event
// ============================

function joinTG() {

    if (typeof fbq !== "undefined") {
        fbq('track', 'Lead');
    }

}

// ============================
// Fade In Animation
// ============================

window.addEventListener("load", () => {

    const card = document.querySelector(".card");

    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";

    setTimeout(() => {

        card.style.transition = "all .8s ease";

        card.style.opacity = "1";
        card.style.transform = "translateY(0)";

    }, 150);

});

// ============================
// Button Ripple Effect
// ============================

document.querySelectorAll(".btn").forEach(button => {

    button.addEventListener("click", function (e) {

        const circle = document.createElement("span");

        const d = Math.max(this.clientWidth, this.clientHeight);

        circle.style.width = circle.style.height = d + "px";

        circle.style.left = e.offsetX - d / 2 + "px";

        circle.style.top = e.offsetY - d / 2 + "px";

        circle.className = "ripple";

        this.appendChild(circle);

        setTimeout(() => {

            circle.remove();

        }, 600);

    });

});