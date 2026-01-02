$(document).ready(function () {
    // Smooth scroll
    $(".learn-more").on("click", function (e) {
        e.preventDefault();
        $('html, body').animate({
            scrollTop: $("#about").offset().top
        }, 800);
    });

    // ScrollReveal animations
    ScrollReveal().reveal('.section', {
        delay: 200,
        distance: '60px',
        duration: 1000,
        origin: 'bottom'
    });
});
