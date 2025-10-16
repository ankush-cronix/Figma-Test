const nav = document.querySelector('.navbar__list');
const menu = document.querySelector('.bx-menu');

menu.addEventListener('click', () => {
    nav.classList.toggle('active');
     menu.classList.toggle('bx-x');
});
