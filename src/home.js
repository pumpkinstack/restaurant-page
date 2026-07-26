export function homePage() {
  const content = document.getElementById("content");
  const mainDiv = document.createElement("div");
  mainDiv.id = "home";

  const section = document.createElement("section");
  section.classList.add("hero");

  const heroDiv = document.createElement("div");
  heroDiv.classList.add("hero-content");

  const h1 = document.createElement("h1");
  h1.textContent = "Savor & Sage ";

  const span = document.createElement("span");
  span.textContent = "Modern Fine Dining";

  const p = document.createElement("p");
  p.textContent =
    "Experience culinary excellence where tradition meets innovation in an atmosphere of understated elegance.";

  const reserveButton = document.createElement("button");
  reserveButton.classList.add("reserveBtn", "btn", "reservationBtn");
  reserveButton.textContent = "Book A Table";

  const menuButton = document.createElement("button");
  menuButton.textContent = "View Menu";
  menuButton.classList.add("menuButton", "btn");

  h1.append(span);
  section.append(h1, p, reserveButton, menuButton);
  heroDiv.append(section);
  mainDiv.append(heroDiv);
  content.appendChild(mainDiv);
}
