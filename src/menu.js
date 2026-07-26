const menuItems = [];

class createMenuCard {
  constructor(name, description, price, img, alt) {
    this.name = name;
    this.description = description;
    this.price = price;
    this.img = img;
    this.alt = alt;
  }
}

function addItemsToMenu(name, description, price, img, alt) {
  const menuCard = new createMenuCard(name, description, price, img, alt);
  menuItems.push(menuCard);
}

function menuCardUI(item) {
  const cardItems = document.createElement("div");
  cardItems.classList.add("menu-item");

  const img = document.createElement("img");
  img.src = item.img;
  img.alt = item.alt;

  const infoDiv = document.createElement("div");
  infoDiv.classList.add("menu-item-info");

  const headerDiv = document.createElement("div");
  headerDiv.classList.add("menu-item-header");

  const h3 = document.createElement("h3");
  h3.textContent = item.name;

  const span = document.createElement("span");
  span.textContent = item.price;
  span.classList.add("price");

  const p = document.createElement("p");
  p.textContent = item.description;

  headerDiv.append(h3, span);
  infoDiv.append(headerDiv, p);
  cardItems.append(img, infoDiv);
  return cardItems;
}

addItemsToMenu(
  "Burrata & Heirloom Tomato",
  "Fresh burrata, heirloom tomatoes, basil oil, aged balsamic, toasted sourdough",
  `$18`,
  "https://images.unsplash.com/photo-1541014741259-de529411b96a?w=200",
  "Bruschetta",
);

addItemsToMenu(
  "Tuna Tartare",
  "Yellowfin tuna, avocado, sesame, soy-lime dressing, wonton crisps",
  `$24`,
  "https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?w=200",
  "Tartare",
);

addItemsToMenu(
  "Wild Mushroom Soup",
  "Porcini, chanterelle, truffle oil, chive crème fraîche",
  `$16`,
  "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=200",
  "Soup",
);

addItemsToMenu(
  "Pan-Seared Salmon",
  "Lemon beurre blanc, roasted fennel, fingerling potatoes",
  `$38`,
  "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=200",
  "Salmon",
);

addItemsToMenu(
  "Truffle Tagliatelle",
  "Handmade pasta, black truffle shavings, parmesan cream sauce",
  `$42`,
  "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=200",
  "Pasta",
);

addItemsToMenu(
  "Mediterranean Seafood Grill",
  "Grilled octopus, prawns, calamari, lemon herb butter, saffron rice",
  `$68`,
  "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200",
  "Seafood",
);

addItemsToMenu(
  "Lobster Risotto",
  "Arborio rice, butter-poached lobster, mascarpone, chives",
  `$52`,
  "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=200",
  "Risotto",
);

addItemsToMenu(
  "Dark Chocolate Fondant",
  "Molten center, vanilla bean ice cream, raspberry coulis",
  `$44`,
  "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=200",
  "Chocolate",
);

export function menuPage() {
  const content = document.getElementById("content");

  const mainDiv = document.createElement("div");
  mainDiv.id = "menu";

  const heroSection = document.createElement("section");
  heroSection.classList.add("menu-hero");

  const heroDiv = document.createElement("div");
  const subtleP = document.createElement("p");
  subtleP.classList.add("subtle");
  subtleP.textContent = "Culinary Excellence";

  const h1 = document.createElement("h1");
  h1.textContent = "Our Menu";

  const dividerDiv = document.createElement("div");
  dividerDiv.classList.add("divider");

  const contentSection = document.createElement("section");
  contentSection.classList.add("menu-content");

  const menuDiv = document.createElement("div");
  menuDiv.id = "menuGrid";
  menuDiv.classList.add("menu-grid");

  menuItems.forEach((item) => {
    menuDiv.appendChild(menuCardUI(item));
  });

  heroDiv.append(subtleP, h1, dividerDiv);
  heroSection.append(heroDiv);
  contentSection.append(menuDiv);
  mainDiv.append(heroSection, contentSection);
  content.append(mainDiv);
}
