// Show or hide FAQ answer when clicked
function toggleFaq(id) {
  var answer = document.getElementById(id);

  if (answer.classList.contains("open")) {
    answer.classList.remove("open");
  } else {
    answer.classList.add("open");
  }
}

// Simple message for newsletter subscribe button
function subscribeAlert(event) {
  event.preventDefault();
  alert("Thank you for subscribing to Wave & Wire updates!");
  event.target.reset();
}