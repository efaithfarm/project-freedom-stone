const student_name_input = document.getElementById("student_name_input");
const student_name_button = document.getElementById("submit_student");

student_name_button.addEventListener("click", function() {
    console.log(`Student name submitted: ${student_name_input().value}`)
})

console.log("JavaScript execution complete. Party on!")
