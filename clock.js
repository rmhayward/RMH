document.getElementById('dt').innerHTML = new Date();
document.getElementById('mycolor').onclick = changeColor;   
document.getElementById('mysize').onclick.style.fontSize = 'xx-large';

function changeColor() {
    document.body.style.color = "green";
}