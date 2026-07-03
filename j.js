<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Notes App</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background: linear-gradient(to right, #ff9966, #ff5e62);
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      margin: 0;
    }

    .app {
      background: #fff;
      padding: 30px;
      border-radius: 12px;
      box-shadow: 0 5px 15px rgba(0,0,0,0.2);
      width: 400px;
    }

    h1 {
      text-align: center;
      color: #ff5e62;
      margin-bottom: 20px;
    }

    textarea {
      width: 100%;
      height: 80px;
      padding: 10px;
      border-radius: 8px;
      border: 1px solid #ccc;
      margin-bottom: 10px;
      resize: none;
    }

    button {
      padding: 10px 15px;
      border: none;
      background: #ff5e62;
      color: #fff;
      border-radius: 8px;
      cursor: pointer;
      transition: background 0.3s;
    }

    button:hover {
      background: #e14b4b;
    }

    .note {
      background: #f4f4f4;
      padding: 12px;
      border-radius: 8px;
      margin: 10px 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .delete {
      background: red;
      padding: 5px 10px;
      border-radius: 6px;
      color: #fff;
      cursor: pointer;
    }
  </style>
</head>
<body>
  <div class="app">
    <h1>My Notes App</h1>
    <textarea id="noteInput" placeholder="Write your note here..."></textarea>
    <button onclick="addNote()">Add Note</button>
    <div id="notesContainer"></div>
  </div>

  <script>
    // Load saved notes when app starts
    window.onload = function() {
      const savedNotes = JSON.parse(localStorage.getItem("notes")) || [];
      savedNotes.forEach(note => displayNote(note));
    };

    function addNote() {
      const input = document.getElementById("noteInput");
      const noteText = input.value.trim();

      if (noteText === "") {
        alert("Please write something!");
        return;
      }

      displayNote(noteText);
      saveNote(noteText);

      input.value = "";
    }

    function displayNote(noteText) {
      const container = document.getElementById("notesContainer");

      const noteDiv = document.createElement("div");
      noteDiv.className = "note";

      const span = document.createElement("span");
      span.textContent = noteText;

      const delBtn = document.createElement("button");
      delBtn.textContent = "Delete";
      delBtn.className = "delete";
      delBtn.onclick = () => {
        noteDiv.remove();
        removeNote(noteText);
      };

      noteDiv.appendChild(span);
      noteDiv.appendChild(delBtn);
      container.appendChild(noteDiv);
    }

    function saveNote(noteText) {
      const notes = JSON.parse(localStorage.getItem("notes")) || [];
      notes.push(noteText);
      localStorage.setItem("notes", JSON.stringify(notes));
    }

    function removeNote(noteText) {
      let notes = JSON.parse(localStorage.getItem("notes")) || [];
      notes = notes.filter(note => note !== noteText);
      localStorage.setItem("notes", JSON.stringify(notes));
    }
  </script>
</body>
</html>
