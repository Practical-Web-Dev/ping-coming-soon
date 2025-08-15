//DOM Elements
const emailForm = document.getElementById("email-form");
const emailInput = document.getElementById("email-input");
const errorMessage = document.querySelector(".error-message");

//Event Listeners 
emailForm.addEventListener("submit", checkEmail);

//Regular Expression (REGEX)
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //Checks for an @ and .com

//Functions
function checkEmail(e) {
  e.preventDefault();
  
//Remove white space in email input
const email = emailInput.value.trim();

//Validate form input
if (email === "" || !emailPattern.test(email)) {
emailInput.classList.add("error-border");
errorMessage.style.display = "block";
} else {
  emailInput.classList.remove("error-border");
  errorMessage.style.display = "none";
  emailInput.value = "";
  alert("Email has been submitted successfully. Check your inbox!");
}

}