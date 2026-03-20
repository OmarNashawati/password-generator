import "./assets/style.css";
import { renderUI } from "./utiles/renderUI.js";
import { generatePassword } from "./utiles/passwordGenerator.js";
import { calculatePasswordStrength } from "./utiles/passwordStrengthCalculator.js";

renderUI();

const paswordInput = document.querySelector("#password-input");
const copyBtn = document.querySelector("#copy-btn");
const optionsContainer = document.querySelector(".password-options");
const slider = document.querySelector(".slider");
const sliderValue = document.querySelector(".slider-value-text");
const generateBtn = document.querySelector("#generate-btn");
const passwordStrengthELe = document.querySelector(".password-strength-text");
const passwordStrengthBarELe = document.querySelector(
  ".password-strength-line",
);

let genratedPassword;

const passwordOptions = {
  hasUpper: true,
  hasLower: true,
  hasNumber: true,
  hasSymbol: false,
  length: 8,
};

document.querySelectorAll('input[type="checkbox"]').forEach((cbx) => {
  const option = cbx.id;
  cbx.checked = passwordOptions[option];
});
calculateSliderValue();

genratedPassword = generatePassword(passwordOptions);
paswordInput.value = genratedPassword;
updatePasswordStrength();

copyBtn.addEventListener("click", () => {
  navigator.clipboard.writeText(paswordInput.value);
  alert(`password ${paswordInput.value} is copied`);
});

optionsContainer.addEventListener("input", (e) => {
  if (e.target.type === "checkbox") {
    const option = e.target.id;
    passwordOptions[option] = e.target.checked;
  }

  if (e.target.type === "range") {
    calculateSliderValue();
    passwordOptions.length = e.target.value;
    sliderValue.textContent = e.target.value;
  }
});

function calculateSliderValue() {
  let sliderPercentage = (slider.value / slider.max) * 100 - 4;
  slider.style.background = `linear-gradient(to right, var(--accent) ${sliderPercentage}%, var(--ice-blue) ${sliderPercentage}%)`;
  sliderValue.textContent = slider.value;
}

function updatePasswordStrength() {
  const passwordStrength = calculatePasswordStrength(genratedPassword);
  passwordStrengthELe.innerText = passwordStrength.strength;
  passwordStrengthBarELe.value = passwordStrength.score;
}

generateBtn.addEventListener("click", () => {
  genratedPassword = generatePassword(passwordOptions);
  paswordInput.value = genratedPassword;
  updatePasswordStrength();
});
