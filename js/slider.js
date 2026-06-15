const slide = document.querySelector('.slide'); 
const dots = Array.from(document.querySelector('.dots').children);  
let index = 1; 
const totalSlides = slide.children.length;

const firstSlide = slide.children[0].cloneNode(true);
const lastSlide = slide.children[totalSlides - 1].cloneNode(true);
slide.appendChild(firstSlide);
slide.insertBefore(lastSlide, slide.firstChild);

const totalSlidesWithClones = slide.children.length;
slide.style.transform = `translateX(-100%)`;

function updateDots() {
    dots.forEach((dot, dotIndex) => {
        dot.classList.toggle("active", dotIndex === index - 1);  
    });
}

function showSlide() {
    slide.style.transition = "transform 0.3s ease";
    slide.style.transform = `translateX(-${index * 100}%)`;

    if (index === 0) { 
        setTimeout(() => {
            slide.style.transition = "none";
            index = totalSlides;
            slide.style.transform = `translateX(-${index * 100}%)`;
        }, 300); 
    }
    if (index === totalSlidesWithClones - 1) {
        setTimeout(() => {
            slide.style.transition = "none";
            index = 1;
            slide.style.transform = `translateX(-${index * 100}%)`;
            updateDots();
        }, 300); 
    }
    updateDots();  
}

function nextSlide() {
    index++;
    if (index >= totalSlidesWithClones) {
        index = 1; 
    }
    showSlide();
}

dots.forEach((dot, dotIndex) => {
    dot.addEventListener('click', () => {
        index = dotIndex + 1; 
        showSlide();
    });
});

setInterval(nextSlide, 3000);
updateDots();