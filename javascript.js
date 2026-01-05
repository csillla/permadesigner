const navList = document.getElementById("navList");
const navBase = document.getElementById("navBase");
const home = document.getElementById("home");
const content = document.getElementById("content");
const contact = document.getElementById("contact");

navBase.addEventListener('click', () => {
    navList.classList.toggle('open');
})

home.addEventListener('click', () => {
    navList.classList.remove('open');
})

content.addEventListener('click', () => {
    navList.classList.remove('open');
})

contact.addEventListener('click', () => {
    navList.classList.remove('open');
})

navList.addEventListener('click', () => {
    navList.classList.remove('open');
})