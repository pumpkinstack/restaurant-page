export function reservationPage() {
  const content = document.getElementById("content");

  const mainDiv = document.createElement("div");
  mainDiv.id = "reservations";

  const heroSection = document.createElement("section");
  heroSection.classList.add("reservation-hero");

  const heroDiv = document.createElement("div");

  const subtleP = document.createElement("p");
  subtleP.classList.add("subtle");
  subtleP.textContent = "Book Your Table";

  const h1 = document.createElement("h1");
  h1.textContent = "Reservations";

  const dividerDiv = document.createElement("div");
  dividerDiv.classList.add("divider");

  const formSection = document.createElement("section");
  formSection.classList.add("form-section");

  const formDiv = document.createElement("div");
  formDiv.classList.add("reservation-form");

  const form = document.createElement("form");
  form.id = "reservationForm";

  const formGrid = document.createElement("div");
  formGrid.classList.add("form-grid");

  const div1 = document.createElement("div");
  div1.classList.add("form-group");

  const nameLabel = document.createElement("label");
  nameLabel.textContent = "Full Name";

  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.placeholder = "John Doe";
  nameInput.required = true;

  div1.append(nameLabel, nameInput);

  const div2 = document.createElement("div");
  div2.classList.add("form-group");

  const emailLabel = document.createElement("label");
  emailLabel.textContent = "Email";

  const emailInput = document.createElement("input");
  emailInput.type = "email";
  emailInput.placeholder = "john@example.com";
  emailInput.required = true;

  div2.append(emailLabel, emailInput);

  const div3 = document.createElement("div");
  div3.classList.add("form-group");

  const phoneLabel = document.createElement("label");
  phoneLabel.textContent = "Phone";

  const phoneInput = document.createElement("input");
  phoneInput.type = "tel";
  phoneInput.placeholder = "+1 (555) 000-0000";
  phoneInput.required = true;

  div3.append(phoneLabel, phoneInput);

  const div4 = document.createElement("div");
  div4.classList.add("form-group");

  const dateLabel = document.createElement("label");
  dateLabel.textContent = "Date";

  const dateInput = document.createElement("input");
  dateInput.type = "date";
  dateInput.required = true;

  div4.append(dateLabel, dateInput);

  const div5 = document.createElement("div");
  div5.classList.add("form-group");

  const timeLabel = document.createElement("label");
  timeLabel.textContent = "Time";

  const timeSelect = document.createElement("select");
  timeSelect.required = true;

  const defaultTime = document.createElement("option");
  defaultTime.value = "";
  defaultTime.textContent = "Select Time";
  timeSelect.append(defaultTime);

  const times = [
    "5:00 PM",
    "5:30 PM",
    "6:00 PM",
    "6:30 PM",
    "7:00 PM",
    "7:30 PM",
    "8:00 PM",
    "8:30 PM",
    "9:00 PM",
    "9:30 PM",
  ];

  times.forEach((time) => {
    const option = document.createElement("option");
    option.value = time;
    option.textContent = time;
    timeSelect.append(option);
  });

  div5.append(timeLabel, timeSelect);

  const div6 = document.createElement("div");
  div6.classList.add("form-group");

  const partyLabel = document.createElement("label");
  partyLabel.textContent = "Party Size";

  const partySelect = document.createElement("select");
  partySelect.required = true;

  const defaultParty = document.createElement("option");
  defaultParty.value = "";
  defaultParty.textContent = "Number of Guests";
  partySelect.append(defaultParty);

  const partySizes = [
    "1 Guest",
    "2 Guests",
    "3 Guests",
    "4 Guests",
    "5 Guests",
    "6 Guests",
    "7+ Guests",
  ];

  partySizes.forEach((size) => {
    const option = document.createElement("option");
    option.value = size;
    option.textContent = size;
    partySelect.append(option);
  });

  div6.append(partyLabel, partySelect);

  const div7 = document.createElement("div");
  div7.classList.add("form-group", "full-width");

  const requestLabel = document.createElement("label");
  requestLabel.textContent = "Special Requests";

  const textarea = document.createElement("textarea");
  textarea.placeholder =
    "Dietary restrictions, special occasions, seating preferences...";

  div7.append(requestLabel, textarea);

  const submitBtn = document.createElement("button");
  submitBtn.classList.add("submitBtn");
  submitBtn.type = "submit";
  submitBtn.textContent = "Submit";

  formGrid.append(div1, div2, div3, div4, div5, div6, div7);
  form.append(formGrid, submitBtn);

  formDiv.append(form);
  formSection.append(formDiv);

  heroDiv.append(subtleP, h1, dividerDiv);
  heroSection.append(heroDiv);

  mainDiv.append(heroSection, formSection);
  content.append(mainDiv);
}