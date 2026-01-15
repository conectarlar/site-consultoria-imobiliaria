const elements = document.querySelectorAll('.fade-up');

function animate() {
    const trigger = window.innerHeight * 0.85;
    elements.forEach(el => {
        if (el.getBoundingClientRect().top < trigger) {
            el.classList.add('show');
        }
    });
}

window.addEventListener('load', animate);
window.addEventListener('scroll', animate);
