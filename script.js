document.addEventListener('DOMContentLoaded', function() {

    // Select the hamburger menu button and the main navigation
    const hamburger = document.querySelector('.hamburger-menu');
    const navMenu = document.querySelector('.main-nav');

    // Add a click event listener to the hamburger menu
    hamburger.addEventListener('click', () => {
        // Toggle the 'nav-active' class on the navigation menu
        // This class, defined in the CSS, will control the menu's visibility
        navMenu.classList.toggle('nav-active');
    });

});