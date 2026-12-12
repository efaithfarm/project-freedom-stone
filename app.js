const student_name_entries = [];
const student_list = document.getElementById("student_submissions_list");
const student_name_input = document.getElementById("student_name_input");
const student_name_button = document.getElementById("submit_student");

student_name_button.addEventListener("click", function() {
    student_name_entries.push(student_name_input.value);
    const student_list_entry = document.createElement("li");
    student_list_entry.textContent = student_name_input.value;
    student_list.appendChild(student_list_entry);
    console.log(`Student name submissions in total: ${student_name_entries}`)
});

console.log("JavaScript execution complete. Party on!")
