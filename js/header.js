const toggleMenu = () => {
    const navList = document.querySelector('nav ul');
    navList.classList.toggle('active');
    navList.style.transition = "all 0.2s ease-in-out";
};
document.addEventListener('click', (event) => {
    const nav = document.querySelector('nav');
    const navList = document.querySelector('nav ul');
    const isClickInside = nav.contains(event.target);

    if (!isClickInside && navList.classList.contains('active')) {
        navList.classList.remove('active');
    }
});