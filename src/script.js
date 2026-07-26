import "./style.css";
import { homePage } from "./home.js";
import { aboutPage } from "./about.js";
import { menuPage } from "./menu.js";
import { reservationPage } from "./reserve.js";

const homeBtn = document.querySelector(".homeBtn");
const menuBtn = document.querySelector(".menuBtn");
const aboutBtn = document.querySelector(".aboutBtn");
const reservationBtn = document.querySelector(".reservationBtn");
const content = document.getElementById("content");
const navBtns = document.querySelectorAll(".navBtn");

function loadPage(page, navBtn) {
  content.textContent = "";
  page();

  navBtns.forEach((btn) => btn.classList.remove("active"));
  if (navBtn) navBtn.classList.add("active");
}

homeBtn.addEventListener("click", () => loadPage(homePage, homeBtn));
aboutBtn.addEventListener("click", () => loadPage(aboutPage, aboutBtn));
menuBtn.addEventListener("click", () => loadPage(menuPage, menuBtn));
reservationBtn.addEventListener("click", () =>
  loadPage(reservationPage, reservationBtn),
);

content.addEventListener("click", (e) => {
  if (e.target.classList.contains("reserveBtn")) {
    loadPage(reservationPage, reservationBtn);
  }

  if (e.target.classList.contains("menuButton")) {
    loadPage(menuPage, menuBtn);
  }
});

loadPage(homePage, homeBtn);
