// Load tools on page load
window.onload = function () {
    loadTools();
    document.getElementById("searchInput")?.addEventListener("keyup", searchTools);
};

// -------- SECTION SWITCHING --------
function showSection(section) {

    document.getElementById("dashboardSection").style.display = "none";
    document.getElementById("addToolSection").style.display = "none";
    document.getElementById("toolListSection").style.display = "none";
    document.getElementById("borrowedSection").style.display = "none";
    document.getElementById("statisticsSection").style.display = "none";

    document.getElementById(section + "Section").style.display = "block";
}

// -------- ADD TOOL --------
async function addTool() {

    const name = document.getElementById("name").value;
    const description = document.getElementById("description").value;
    const owner = document.getElementById("owner").value;

    if (!name || !description || !owner) {
        alert("Fill all fields");
        return;
    }

    await fetch("/addTool", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, description, owner })
    });

    document.getElementById("name").value = "";
    document.getElementById("description").value = "";
    document.getElementById("owner").value = "";

    loadTools();
    showSection("toolList");
}

// -------- LOAD TOOLS --------
async function loadTools() {

    const response = await fetch("/getTools");
    const tools = await response.json();

    const table = document.getElementById("toolTable");
    table.innerHTML = "";

    tools.forEach(tool => {
        table.innerHTML += `
            <tr>
                <td>${tool.name}</td>
                <td>${tool.description}</td>
                <td>${tool.owner}</td>
                <td>
                    <button class="btn btn-sm btn-danger"
                        onclick="deleteTool('${tool._id}')">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

// -------- DELETE TOOL --------
async function deleteTool(id) {

    await fetch(`/deleteTool/${id}`, {
        method: "DELETE"
    });

    loadTools();
}

// -------- SEARCH --------
function searchTools() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const rows = document.querySelectorAll("#toolTable tr");

    rows.forEach(row => {
        const text = row.innerText.toLowerCase();
        row.style.display = text.includes(input) ? "" : "none";
    });
}