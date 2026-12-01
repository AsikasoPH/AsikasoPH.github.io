
var currentUser = getCurrentUser();                   // example: "demo@asikaso.ph", or null
var storageKey = "asikaso_checklist_" + currentUser;  // a different key for each user

var needLoginBox = document.getElementById("need-login");
var checklistBox = document.getElementById("checklist-area");
var checkboxes = document.querySelectorAll(".item");  // every checkbox in the list
var coreBoxes = document.querySelectorAll(".core");   // only the 8 main requirements

function updateProgress() {
  var done = 0;
  for (var i = 0; i < coreBoxes.length; i++) {
    if (coreBoxes[i].checked) {
      done = done + 1;
    }
  }
  document.getElementById("progress-text").textContent = done + " of " + coreBoxes.length + " ready";
}

function saveChecklist() {
  var ticked = [];                                    // an empty list
  for (var i = 0; i < checkboxes.length; i++) {
    if (checkboxes[i].checked) {
      ticked.push(checkboxes[i].value);               // add the id, example "birth"
    }
  }
  localStorage.setItem(storageKey, JSON.stringify(ticked));
  updateProgress();
}

function loadChecklist() {
  var saved = localStorage.getItem(storageKey);       // text, or null if nothing is saved yet
  var ticked = [];
  if (saved !== null) {
    ticked = JSON.parse(saved);                       // turn the text back into a list
  }
  for (var i = 0; i < checkboxes.length; i++) {
    checkboxes[i].checked = ticked.indexOf(checkboxes[i].value) !== -1;
  }
  updateProgress();
}

for (var i = 0; i < checkboxes.length; i++) {
  checkboxes[i].addEventListener("change", saveChecklist);
}

if (currentUser !== null) {
  document.getElementById("user-email").textContent = currentUser;
  needLoginBox.hidden = true;
  checklistBox.hidden = false;
  loadChecklist();
} else {
  needLoginBox.hidden = false;
  checklistBox.hidden = true;
}
