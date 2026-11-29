const menuIcon = document.getElementById('menu-bar');
const navList = document.getElementById('nav-list');
const header =document.querySelector('header');
menuIcon.addEventListener('click', () =>{
    navList.classList.toggle('show');
    header.classList.toggle('showBoxShadow');
});
navList.querySelectorAll('li').forEach(link =>{
    link.addEventListener('click', ()=>{
        navList.classList.remove('show');
        header.classList.remove('showBoxShadow');
    });
});