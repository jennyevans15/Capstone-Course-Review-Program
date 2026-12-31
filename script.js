const reviews = [
  {facultyName: "John Smith", courseNumber: "BU101", term: "Fall 2026", status: "complete", replied: true},
  {facultyName: "Pam Jones", courseNumber: "MA121", term: "Fall 2026", status: "incomplete", replied: true},
  {facultyName: "Henry Taylor", courseNumber: "MT150", term: "Fall 2026", status: "complete", replied: false},
  {facultyName: "Shirley Temple", courseNumber: "IT250", term: "Fall 2026", status: "incomplete", replied: false},
  {facultyName: "Mickey Mouse", courseNumber: "MA465", term: "Fall 2026", status: "complete", replied: true},
  {facultyName: "Donald Duck", courseNumber: "SM250", term: "Fall 2026", status: "incomplete", replied: true}
];

const report = document.querySelector("#report");
const summary = document.querySelector("#summary");
const form = document.querySelector("#add-form");
const resetButton = document.querySelector("#reset");

function drawReport(filteredReviews = reviews) {

  report.innerHTML = "";

  const total = reviews.length;

  const complete = reviews.filter(function(review) {
    return review.status === "complete";
  }).length;

  const incomplete = reviews.filter(function(review) {
    return review.status === "incomplete";
  }).length;

  summary.textContent =
    "Total Reviews: " + total +
    " | Complete: " + complete +
    " | Incomplete: " + incomplete +
    " | Showing: " + filteredReviews.length;

  if (filteredReviews.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No matching course reviews found.";
    report.appendChild(li);
    return;
  }

  filteredReviews.forEach(function(review) {

    const li = document.createElement("li");

    li.textContent =
      review.term +
      " | " +
      review.courseNumber +
      " | " +
      review.facultyName +
      " | " +
      review.status;

    report.appendChild(li);

  });
}

form.addEventListener("submit", function(event) {

  event.preventDefault();

  const courseNumber = document.querySelector("#courseNumber")
    .value.trim().toUpperCase();

  const status = document.querySelector("#status").value;

  const term = document.querySelector("#term").value;

  const filteredReviews = reviews.filter(function(review) {

    const matchesCourse =
      courseNumber === "" ||
      review.courseNumber.toUpperCase().includes(courseNumber);

    const matchesStatus =
      status === "all" ||
      review.status === status;

    const matchesTerm =
      term === "all" ||
      review.term === term;

    return matchesCourse && matchesStatus && matchesTerm;

  });

  drawReport(filteredReviews);

});

resetButton.addEventListener("click", function() {

  document.querySelector("#courseNumber").value = "";

  document.querySelector("#status").value = "all";

  document.querySelector("#term").value = "all";

  drawReport();

});

drawReport();


document.addEventListener("DOMContentLoaded", function() {
  drawReport();
});

