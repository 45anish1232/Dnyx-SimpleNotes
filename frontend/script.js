const API_URL = "http://localhost:5001/api/notes"; 
// later replace with your deployed backend URL

const form = document.getElementById("noteForm");
const notesDiv = document.getElementById("notes");

// Fetch notes
async function getNotes() {
  const res = await fetch(API_URL);
  const notes = await res.json();

  notesDiv.innerHTML = "";
  notes.forEach(note => {
    const div = document.createElement("div");
    div.className = "note";
    div.innerHTML = `
      <h3>${note.title}</h3>
      <p>${note.description}</p>
      <small>${new Date(note.createdAt).toLocaleString()}</small>
    `;
    notesDiv.appendChild(div);
  });
}

// Add note
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;

  await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title, description })
  });

  form.reset();
  getNotes();
});

// Initial load
getNotes();
