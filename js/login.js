const wrapper = document.querySelector(".wrapper");
const registerBtn = document.getElementById("registerBtn");
const loginBtn = document.getElementById("loginBtn");
const overlayLeft = document.querySelector(".overlay-left");
const overlayRight = document.querySelector(".overlay-right");

registerBtn.addEventListener("click", () => {
wrapper.classList.add("active");
overlayLeft.classList.remove("d-none");
overlayLeft.classList.add("d-block");
overlayRight.classList.add("d-none")


});

loginBtn.addEventListener("click", () => {
wrapper.classList.remove("active");
overlayLeft.classList.remove("d-block");
overlayLeft.classList.add("d-none");
overlayRight.classList.remove("d-none")
overlayRight.classList.add("d-block") 

});


