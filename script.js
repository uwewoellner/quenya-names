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

      const resultDiv = document.getElementById("result");

if (result) {
    resultDiv.innerHTML = `
        <h2>${result.name}</h2>
        <p><strong>Origin:</strong> ${result.origin}</p>
        <p><strong>Original meaning:</strong> ${result.originalMeaning}</p>
        <h3>Quenya equivalents</h3>
        ${result.equivalents.map(equivalent => `
          <h4>${equivalent.name}</h4>
<p><em>${equivalent.interpretation}</em></p>

<ul>
    ${equivalent.components.map(component => `
        <li>
            <strong>${component.language} ${component.form}</strong>
            [${component.partOfSpeech}; ${component.meaning}]
        </li>
    `).join("")}
</ul>

${equivalent.notes ? `<p><strong>Note:</strong> ${equivalent.notes}</p>` : ""}
        `).join("")}
    `;
} else {
    resultDiv.innerHTML = "<p>Sorry, that name isn't in our database yet.</p>";
}
    } catch (error) {
        alert("Something went wrong while loading the database.");
        console.error(error);
    }
}
