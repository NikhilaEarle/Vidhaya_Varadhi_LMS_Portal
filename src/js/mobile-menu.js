const menuBtn =
    document.getElementById("mobileMenuBtn");

const menu =
    document.getElementById("mobileMenu");

const closeBtn =
    document.getElementById("closeMenu");

if (menuBtn) {

    menuBtn.addEventListener("click", () => {

        menu.classList.remove("hidden");

    });

}

if (closeBtn) {

    closeBtn.addEventListener("click", () => {

        menu.classList.add("hidden");

    });

}