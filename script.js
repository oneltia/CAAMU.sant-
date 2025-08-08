// Gestion de l'overlay de navigation mobile
const navToggler = document.querySelector('.nav-toggler');
const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');
const closeBtn = document.querySelector('.close-btn');

// Ouvre l'overlay quand on clique sur l'icône menu
navToggler.addEventListener('click', () => {
    mobileNavOverlay.classList.add('active');
});

// Ferme l'overlay quand on clique sur le bouton de fermeture
closeBtn.addEventListener('click', () => {
    mobileNavOverlay.classList.remove('active');
});
let slideIndex = 0;
let timeoutId = null;

showSlides();

function showSlides() {
    let i;
    let slides = document.getElementsByClassName("slide");
    let dots = document.getElementsByClassName("dot");
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) {slideIndex = 1}
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active", "");
    }
    slides[slideIndex-1].style.display = "block";
    dots[slideIndex-1].className += " active";
    timeoutId = setTimeout(showSlides, 5000); // Change image every 5 seconds
}

function currentSlide(n) {
    clearTimeout(timeoutId);
    slideIndex = n - 1;
    showSlides();
}
