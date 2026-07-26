export function aboutPage() {
  const content = document.getElementById("content");
  const mainDiv = document.createElement("div");
  mainDiv.id = "about";

  const heroSection = document.createElement("section");
  heroSection.classList.add("about-hero");

  const heroDiv = document.createElement("div");

  const subtleP = document.createElement("p");
  subtleP.classList.add("subtle");
  subtleP.textContent = "Our Story";

  const h1 = document.createElement("h1");
  h1.textContent = "About Us";

  const dividerDiv = document.createElement("div");
  dividerDiv.classList.add("divider");

  const contentSection = document.createElement("section");
  contentSection.classList.add("content-section");

  const contentDiv = document.createElement("div");
  contentDiv.classList.add("about-content");

  const h2 = document.createElement("h2");
  h2.textContent = "A Culinary Journey";

  const p1 = document.createElement("p");
  p1.textContent =
    "Savor & Sage was born from a simple belief: that exceptional food has the power to create lasting memories. Founded by Chef Antonio Rivera, our restaurant combines classical techniques with modern innovation.";

  const p2 = document.createElement("p");
  p2.textContent =
    "We source only the finest seasonal ingredients from local farms and trusted purveyors around the world. Every dish that leaves our kitchen tells a story of passion, precision, and creativity.";

  const p3 = document.createElement("p");
  p3.textContent =
    "Our intimate dining room, with its warm lighting and elegant décor, provides the perfect backdrop for an unforgettable evening.";

  heroDiv.append(subtleP, h1, dividerDiv);
  contentDiv.append(h2, p1, p2, p3);
  heroSection.append(heroDiv);
  contentSection.append(contentDiv);
  mainDiv.append(heroSection, contentSection);
  content.appendChild(mainDiv);
}
