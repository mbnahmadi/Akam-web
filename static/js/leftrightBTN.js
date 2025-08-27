const scrollLeftBtn = document.getElementById('scroll-left');
const scrollRightBtn = document.getElementById('scroll-right');
const scrollContainer = document.querySelector('.scroll-container');
const scrollDots = document.querySelectorAll('.scrolldot');

const updateDots = () => {
    const scrollPosition = scrollContainer.scrollLeft;
    const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;
    const dotCount = scrollDots.length;
    const scrollFraction = scrollPosition / maxScroll;
    const activeDotIndex = Math.round(scrollFraction * (dotCount - 1));
    console.log("activeDotIndex: " + activeDotIndex);

    scrollDots.forEach((dot, index) => {
        dot.classList.toggle('active', index === activeDotIndex);
    });
};

scrollContainer.addEventListener('scroll', updateDots);

scrollContainer.addEventListener('wheel', (event) => {
    event.preventDefault();
    scrollContainer.scrollLeft += event.deltaY;
});

scrollLeftBtn.addEventListener('click', () => {
    const scrollDistance = scrollContainer.clientWidth;
    scrollContainer.scrollBy({
        left: -scrollDistance,
        behavior: 'smooth'
    });
});

scrollRightBtn.addEventListener('click', () => {
    const scrollDistance = scrollContainer.clientWidth;
    scrollContainer.scrollBy({
        left: scrollDistance,
        behavior: 'smooth'
    });
});

// Initialize dots on load
updateDots();