const student_name_entries = [];
const student_list = document.getElementById("student_submissions_list");
const student_name_input = document.getElementById("student_name_input");
const student_name_button = document.getElementById("submit_student");
const student_name_validation_msg = document.getElementById("student_validation_msg");
const session_date_input = document.getElementById("session_date_input");
const session_minutes_input = document.getElementById("session_minutes_input");

student_name_button.addEventListener("click", function() {
    const name_input_value = student_name_input.value.trim();
    const date_input_value = session_date_input.value;
    const minutes_input_value = session_minutes_input.valueAsNumber;
    if (name_input_value === "") {
        student_name_validation_msg.textContent = "Please enter a student name so they can be executed.";
        console.log("Students cannot be executed without identification");
    } else if (date_input_value === "") {
        student_name_validation_msg.textContent = "All sessions occurring outside of calendar standards constitute MSC standards violations. Please try again.";
        console.log("The session has to have happened at some point");
    } else if (!Number.isInteger(minutes_input_value) || minutes_input_value <= 0) {
        student_name_validation_msg.textContent = "The selected duration of your session violates physical time-space contiuum laws. Please try again.";
        console.log("How can we pay you if you don't give us a time, yo?");
    }else {
        student_name_entries.push(name_input_value);
        const student_list_entry = document.createElement("li");
        student_list_entry.textContent = name_input_value;
        student_list.appendChild(student_list_entry);
        student_name_validation_msg.textContent = "";
        student_name_input.value = "";
        console.log(`Students executed: ${student_name_entries}`);
        console.log(`${date_input_value}, ${typeof date_input_value}`);
        console.log(`${minutes_input_value}, ${typeof minutes_input_value}`);
    };
});

console.log("JavaScript execution complete. Party on!")
