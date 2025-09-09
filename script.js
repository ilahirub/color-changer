const headingEl = document.querySelector(".heading");
const btn1El = document.querySelector(".btn1");
const btn2El = document.querySelector(".btn2");
const btn3El = document.querySelector(".btn3");
const bodyEl = document.querySelector("body");

btn1El.addEventListener("click", () => {
  bodyEl.style.backgroundColor = "red";
});

btn2El.addEventListener("click", () => {
  headingEl.style.fontSize = "80px";
});

btn3El.addEventListener("click", function () {
  bodyEl.style.backgroundColor = "";
  headingEl.style.fontSize = "";
});
