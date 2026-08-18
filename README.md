# Restaurant Page

Live demo: [pumpkinstack.github.io/restaurant-page](https://pumpkinstack.github.io/restaurant-page/)

A multi-section restaurant website built as a single-page app, with tabbed navigation between sections.

## Features

* Tabbed navigation → switch between Home, Menu, About, and Reservation sections without page reloads
* Event delegation → single listener handles all tab-switching logic
* Dynamically rendered content per section

## Project Structure

src/
├── index.html # App shell
├── style.css # Styling
├── script.js # Entry point, event delegation logic
├── home.js # Home section content
├── menu.js # Menu section content
├── about.js # About section content
├── reserve.js # Reservation section content
└── assets/ # Background images per section


## Getting Started

npm install
npm run dev


## Tech Stack

* Vanilla JavaScript
* Webpack
* DOM APIs, event delegation