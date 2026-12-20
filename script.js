async function findName() {
    const input = document.getElementById("nameInput").value.trim();

    if (!input) {
        alert("Please enter a name!");
        return;
    }

    try {
        const response = await fetch("names.json");
        const data = await response.json();

        const result = data.names.find(entry =>
            entry.name.toLowerCase() === input.toLowerCase() ||
            (entry.aliases || []).some(alias =>
                alias.toLowerCase() === input.toLowerCase()
            )
        );

        if (result) {
            alert("Found: " + result.name);
        } else {
            alert("Sorry, that name isn't in our database yet.");
        }

    } catch (error) {
        alert("Something went wrong while loading the database.");
        console.error(error);
    }
}
