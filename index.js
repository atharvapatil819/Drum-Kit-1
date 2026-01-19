let nodrums = document.querySelectorAll(".drums").length;
for (i = 0; i < nodrums; i++) {
  document.querySelectorAll(".drums")[i].addEventListener("click", function restoclick() {
      let btn = this.innerHTML; 
      makesound(btn); 
      animation(btn);
      
    });
}
document.addEventListener("keypress",function(event){
    
    makesound(event.key);
    animation(event.currentkey)
}) 
function makesound(key){ 
    switch (key) {
        case "w":
          let audio0 = new Audio("sounds/crash.mp3");
          audio0.play();
          break; 
          case "a":
          let audio1 = new Audio("sounds/kick-bass.mp3");
          audio1.play();
          break;  
          case "s":
          let audio2 = new Audio("sounds/snare.mp3");
          audio2.play();
          break;  
          case "d":
          let audio3 = new Audio("sounds/tom-1.mp3");
          audio3.play();
          break; 
          case "j":
          let audio4 = new Audio("sounds/tom-2.mp3");
          audio4.play();
          break; 
          case "k":
          let audio5 = new Audio("sounds/tom-3.mp3");
          audio5.play();
          break; 
          case "l":
          let audio6 = new Audio("sounds/tom-4.mp3");
          audio6.play();
          break; 
      }

    } 
    function animation(currentkey){ 
        let activebtn = document.querySelector("." + currentkey);
 activebtn.classList.add("pressed"); 

 setTimeout(function(){
   activebtn.classList.remove("pressed");
 }, 100);
 
    }