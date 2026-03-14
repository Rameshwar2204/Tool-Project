// -------- SECTION SWITCHING --------
function showSection(section){
  const sections = [
    "dashboardSection",
    "addToolSection",
    "toolListSection",
    "borrowedSection",
    "statisticsSection"
  ];

  sections.forEach(id=>{
    const el = document.getElementById(id);
    if(el) el.style.display = "none";
  });

  const target = document.getElementById(section);
  if(target) target.style.display = "block";

  // Load statistics when statistics page opens
  if(section === "statisticsSection"){
    loadStatistics();
  }
}

// -------- ADD TOOL --------
async function addTool(){
  const name = document.getElementById("name").value.trim();
  const description = document.getElementById("description").value.trim();
  const owner = document.getElementById("owner").value.trim();

  if(!name || !description || !owner){
    alert("Fill all fields");
    return;
  }

  await fetch("/addTool",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({name,description,owner})
  });

  document.getElementById("name").value="";
  document.getElementById("description").value="";
  document.getElementById("owner").value="";

  loadTools();
  showSection("toolListSection");
}

// -------- LOAD TOOLS --------
async function loadTools(){
  const res = await fetch("/getTools");
  const tools = await res.json();

  const table = document.getElementById("toolTable");
  table.innerHTML="";

  tools.forEach(tool => {

    table.innerHTML += `
<tr>
<td>${tool.name}</td>
<td>${tool.description}</td>
<td>${tool.owner}</td>

<td>

<button class="btn btn-sm btn-success"
onclick="BorrowTool('${tool.name}')">
Borrow
</button>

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
async function deleteTool(id){
  await fetch("/deleteTool/"+id,{method:"DELETE"});
  loadTools();
}

// -------- SEARCH --------
function searchTools(){
  const input = document.getElementById("searchInput").value.toLowerCase();
  const rows = document.querySelectorAll("#toolTable tr");

  rows.forEach(r=>{
    r.style.display = r.innerText.toLowerCase().includes(input) ? "" : "none";
  });
}

// -------- BORROW TOOL --------
function BorrowTool(name){

  const confirmBorrow = confirm("Do you want to borrow this tool?\n\nTool: " + name);

  if(confirmBorrow){

    // save borrowed tool in localStorage
    let borrowedTools = JSON.parse(localStorage.getItem("borrowedTools")) || [];

    borrowedTools.push(name);

    localStorage.setItem("borrowedTools", JSON.stringify(borrowedTools));

    alert("Borrowing successful for: " + name);

  }else{
    alert("Borrowing cancelled");
  }

}

// -------- LOAD STATISTICS --------
async function loadStatistics(){

  const res = await fetch("/getTools");
  const tools = await res.json();

  const totalTools = tools.length;

  const borrowedTools = JSON.parse(localStorage.getItem("borrowedTools")) || [];

  const total = document.getElementById("totalTools");
  const borrowed = document.getElementById("borrowedCount");
  const available = document.getElementById("availableCount");
  const history = document.getElementById("borrowHistory");

  if(total) total.innerText = totalTools;
  if(borrowed) borrowed.innerText = borrowedTools.length;
  if(available) available.innerText = totalTools - borrowedTools.length;

  if(history){
    history.innerHTML = "";

    borrowedTools.forEach(tool=>{
      const li = document.createElement("li");
      li.textContent = tool;
      history.appendChild(li);
    });
  }

}

// -------- PAGE LOAD --------
window.onload = ()=>{
  loadTools();

  const search = document.getElementById("searchInput");
  if(search) search.addEventListener("keyup",searchTools);
};