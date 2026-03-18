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