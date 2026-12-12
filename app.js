const student_name_entries = [];
const student_list = document.getElementById("student_submissions_list");
const student_name_input = document.getElementById("student_name_input");
const student_name_button = document.getElementById("submit_student");
const student_name_validation_msg = document.getElementById("student_validation_msg");

student_name_button.addEventListener("click", function() {
    const input_value = student_name_input.value.trim();
    if (input_value === "") {
        student_name_validation_msg.textContent = "Please enter a student name so they can be executed.";
        console.log("Students cannot be executed without identification");
    } else {
        student_name_entries.push(input_value);
        const student_list_entry = document.createElement("li");
        student_list_entry.textContent = input_value;
        student_list.appendChild(student_list_entry);
        student_name_validation_msg.textContent = "";
        student_name_input.value = "";
        console.log(`Students executed: ${student_name_entries}`)
    };
});

console.log("JavaScript execution complete. Party on!")
