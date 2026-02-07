📒 Dnyx-SimpleNotes

A simple full-stack Notes application that allows users to create, view, update, and delete notes.
This project demonstrates core backend concepts like REST APIs, CRUD operations, database integration, and deployment.

🚀 Live Demo

🔗 Frontend (Vercel):
https://dnyx-simple-notes-eosin.vercel.app/

🔗 Backend API (Render):
https://dnyx-simple-notes-backend.onrender.com

📂 GitHub Repository

🔗 https://github.com/45anish1232/Dnyx-SimpleNotes

🛠 Tech Stack
Backend

Node.js

Express.js

MongoDB Atlas

Mongoose

dotenv

CORS

Frontend

HTML

CSS

JavaScript (Vanilla JS)

Hosting

Backend: Render

Frontend: Vercel

✨ Features

✅ Create a new note

✅ View all notes

✅ Update existing notes

✅ Delete notes

✅ Input validation (title & description required)

✅ Notes stored permanently in MongoDB

✅ Fully deployed backend & frontend

📌 API Endpoints
Method	Endpoint	Description
GET	/api/notes	Get all notes
POST	/api/notes	Create a new note
GET	/api/notes/:id	Get note by ID
PUT	/api/notes/:id	Update note
DELETE	/api/notes/:id	Delete note
🧪 Example Note Schema
{
  "title": "My first note",
  "description": "This API finally works 🔥",
  "createdAt": "2026-02-07T16:49:33.872Z"
}
