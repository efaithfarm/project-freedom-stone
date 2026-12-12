const student_name_entries = [];

const student_name_input = document.getElementById("student_name_input");
const student_name_button = document.getElementById("submit_student");

student_name_button.addEventListener("click", function() {
    student_name_entries.push(student_name_input.value);
    console.log(`Student name submissions in total: ${student_name_entries}`)
});

console.log("JavaScript execution complete. Party on!")
