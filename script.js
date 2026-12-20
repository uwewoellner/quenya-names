function findName() {
    const name = document.getElementById("nameInput").value;

    if (name.trim() === "") {
        alert("Please enter your name!");
        return;
    }

    alert("Searching for the Quenya equivalent of " + name + "...");
}
