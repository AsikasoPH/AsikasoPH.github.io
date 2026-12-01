
var searchBox = document.getElementById("search");
var jobs = document.querySelectorAll(".job");        // all the job cards

searchBox.addEventListener("input", function () {
  var word = searchBox.value.toLowerCase();          // what the user typed, in small letters
  var shown = 0;                                     // how many cards are still visible

  for (var i = 0; i < jobs.length; i++) {
    var text = jobs[i].textContent.toLowerCase();    // all the text inside this card
    if (text.indexOf(word) !== -1) {                 // found the word
      jobs[i].hidden = false;
      shown = shown + 1;
    } else {
      jobs[i].hidden = true;
    }
  }

  var empty = document.getElementById("no-results");
  if (shown === 0) {
    empty.textContent = "No hiring notices match.";
  } else {
    empty.textContent = "";
  }
});
