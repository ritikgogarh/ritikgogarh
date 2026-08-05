document.addEventListener("DOMContentLoaded", function() {
    // Show the popup after the page loads
    setTimeout(function() {
        document.getElementById("welCome").style.display = "block";
    }, 2000); // Adjust the delay (in milliseconds) as needed
    
});

function closePopup() {
    document.getElementById("welCome").style.display = "none";
}



// <!-- menu bar -->

    function showSidebar(){
       const sidebar = document.querySelector(".sidebar")
       sidebar.style.display = "flex";
    }
    function closeSidebar(){
       const sidebar = document.querySelector(".sidebar")
       sidebar.style.display = "none";
    }
// eye moves
document.querySelector("body").addEventListener("mousemove", eyeball);

function eyeball() {
  const eye = document.querySelectorAll(".eyes");
  eye.forEach(function (eye) {
    let x = eye.getBoundingClientRect().left + eye.clientWidth / 2;
    let y = eye.getBoundingClientRect().top + eye.clientHeight / 2;

    let radian = Math.atan2(event.pageX - x, event.pageY - y);
    let rotate = radian * (180 / Math.PI) * -1 + 270;
    eye.style.transform = "rotate(" + rotate + "deg)";
  });
}




// <!-- slide image js -->

let currentIndex = 0;

function changeSlide() {
 const slides = document.getElementsByClassName('slide');
 slides[currentIndex].style.opacity = '0';
 currentIndex = (currentIndex + 1) % slides.length;
 slides[currentIndex].style.opacity = '1';
}

setInterval(changeSlide, 3000);


//  /* type text  */

const text = document.querySelector(".sec-text");

const textLoad = () => {
    setTimeout(() => {
        text.textContent = "RITIK YADAV";
    }, 0);
    setTimeout(() => {
        text.textContent = "WEB DEVLOPER";
    }, 4000);
    setTimeout(() => {
        text.textContent = "DESIGNER";
    }, 8000); //1s = 1000 milliseconds
}

textLoad();
setInterval(textLoad, 12000);