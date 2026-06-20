const menuIcon = document.getElementById("menu_icon");
const mobileMenu = document.getElementById("mobile_menu");

if (menuIcon && mobileMenu) {
  menuIcon.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
  });

  mobileMenu.querySelectorAll(".link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("active");
    });
  });
}

const searchInput = document.getElementById("search_input");
const searchBtn = document.getElementById("search_btn");
const searchResult = document.getElementById("search_result");

const gamesList = [
  "assassin's creed",
  "cyberpunk 2077",
  "god of war",
  "gta 6",
  "bully",
  "pubg",
  "warframe",
  "lost ark",
  "apex legends",
];

function checkGame() {
  const value = searchInput.value.trim().toLowerCase();

  if (value === "") {
    searchResult.textContent = "";
    searchResult.className = "p6";
    return;
  }

  if (gamesList.includes(value)) {
    searchResult.textContent = " Game found ✓";
    searchResult.className = "p6 found";
  } else {
    searchResult.textContent = "Game not found. Try another game! ✗ ";
    searchResult.className = "p6 notfound";
  }
}

if (searchBtn && searchInput && searchResult) {
  searchBtn.addEventListener("click", checkGame);

  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      checkGame();
    }
  });
}

const soonButtons = document.querySelectorAll(".soon_btn");

soonButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    alert("Coming Soon! 🚀");
  });
});

const contactFormFields = document.getElementById("contact_form_fields");
const contactName = document.getElementById("contact_name");
const contactEmail = document.getElementById("contact_email");
const contactAge = document.getElementById("contact_age");
const contactMessage = document.getElementById("contact_message");
const contactMsg = document.getElementById("contact_msg");

if (contactFormFields) {
  contactFormFields.addEventListener("submit", (e) => {
    e.preventDefault();

    const nameValue = contactName.value.trim();
    const emailValue = contactEmail.value.trim();
    const ageValue = contactAge.value.trim();
    const messageValue = contactMessage.value.trim();

    if (
      nameValue === "" ||
      emailValue === "" ||
      ageValue === "" ||
      messageValue === ""
    ) {
      contactMsg.textContent = "Please fill in all fields before sending ✗";
      contactMsg.className = "contact_msg notfound";
      return;
    }

    contactMsg.textContent = "Your message has been sent successfully ✓";
    contactMsg.className = "contact_msg found";
    contactFormFields.reset();
  });
}
