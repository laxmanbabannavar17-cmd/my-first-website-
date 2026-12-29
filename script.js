
function toggleMenu() {
    const navLinks = document.getElementById("navLinks");
    navLinks.classList.toggle("active");
}

function closeMenu() {
    document.getElementById("navLinks")
        .classList.remove("active");
}

function showMessage() {
    alert("Thank you for contacting us!");
}
