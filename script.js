
function addStudent() {

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;

    if (name === "" || roll === "") {
        alert("Please enter all details");
        return;
    }

    let student = document.createElement("li");

    student.innerHTML =
        "Name: " + name + " | Roll No: " + roll;

    document.getElementById("studentList")
        .appendChild(student);

    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
}
