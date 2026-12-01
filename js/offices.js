
var searchButton = document.getElementById("open-map");

searchButton.addEventListener("click", function () {
  var office = document.getElementById("office").value;            // example: "SSS branch"
  var place = document.getElementById("place").value;              // example: "Las Piñas"

  var url = "https://www.google.com/maps/search/?api=1&query=" +
            encodeURIComponent(office + " " + place);

  window.open(url, "_blank");                                      // open in a new tab
});
