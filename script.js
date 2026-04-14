//NAV
const ul = document.querySelector(".menu__ul");
const activeBubble = document.querySelector(".active-bubble")
const menuButton = document.getElementById("menu-button")

ul.addEventListener("click", (e) => {
    const li = e.target.closest("li");
    if (!li) return;
        
    ul.querySelectorAll(".menu__li").forEach(el =>
        el.classList.remove("active")
    );

    li.classList.add("active");
    
    setTimeout(() => {
        ul.classList.remove('open')
    }, 700);
    console.log("Clicked:", li);
});

menuButton.addEventListener('click', (e)=> {
    ul.classList.toggle("open");
})


//HOME
const contactHomeBtn = document.querySelector('.contact-btn')

const add3DTilt = (el, { maxRotate = 10 } = {}) => {
    el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect()
        const x = e.clientX - rect.left
        const y = e.clientY - rect.top

        const centerX = rect.width / 2
        const centerY = rect.height / 2

        const rotateX = ((y - centerY) / centerY) * -maxRotate
        const rotateY = ((x - centerX) / centerX) * maxRotate

        el.style.transform = `
            perspective(600px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
        `
    })

    el.addEventListener('mouseleave', () => {
        resetPosition(el)
    })
}

const resetPosition = el => {
    el.style.transform = `
            perspective(600px)
            rotateX(0deg)
            rotateY(0deg)
        `
}

setInterval(() => {
    contactHomeBtn.classList.remove('glow')
    setTimeout(()=> {
        contactHomeBtn.classList.add('glow')
    }, 100)
}, 7000);

add3DTilt(contactHomeBtn, { maxRotate: 12 })