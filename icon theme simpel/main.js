let sun = document.getElementById('sun');
let moon = document.getElementById('moon');
let root = document.documentElement;

moon.onclick = function () {
    root.style.setProperty('--button-bg-color','#ffcc00');
    root.style.setProperty('--back-color','#fff');
    sun.style.opacity = "1";
    moon.style.opacity = "0";
    moon.style.transform = "translateX(-40px)";
    sun.style.transform = "translateX(0px)";
    
}
sun.onclick = function () {
    root.style.setProperty('--button-bg-color','rgb(32, 32, 59)');
    root.style.setProperty('--back-color','#000');
    sun.style.opacity = "0";
    moon.style.opacity = "1";
    sun.style.transform = "translateX(40px)";
    moon.style.transform = "translateX(0px)";
}