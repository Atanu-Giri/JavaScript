let randomColor = function () {
  const hexColor = "0123456789ABCDEF";
  let color = '#'

   for(let i = 0; i < 6; i++) {
    color += hexColor[Math.floor(Math.random() * 16)];
   }
   return color;
};
// console.log(randomColor())
let stopInterval;
const startColorChanger = function(){
    stopInterval = setInterval(changeBgColor, 1000);
     function changeBgColor() {
         document.querySelector('main').style.backgroundColor = randomColor();
}
}

const stopColorChanger = function(){
    clearInterval(stopInterval, 1000);
     stopInterval = null;
}


document.getElementById('start').addEventListener('click', startColorChanger);
document.getElementById('stop').addEventListener('click', stopColorChanger);