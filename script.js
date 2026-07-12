// ===============================
// Get HTML Elements
// ===============================

// Textarea where user writes notes
const noteInput = document.getElementById("noteInput");

// Add Note Button
const addBtn = document.getElementById("addBtn");

// Container that stores all notes
const notesContainer = document.getElementById("notesContainer");


// ===============================
// Load Saved Notes
// ===============================

// Get notes from localStorage.
// If no notes exist, use an empty array.
let notes = JSON.parse(localStorage.getItem("notes")) || [];


// ===============================
// Save Notes Function
// ===============================

// Store notes array into browser localStorage
function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}


// ===============================
// Display Notes Function
// ===============================

// Displays every note on the page
function displayNotes() {

    // Remove existing notes from screen
    notesContainer.innerHTML = "";

    // Loop through each note
    notes.forEach((note, index) => {

        // Create a new div
        const noteCard = document.createElement("div");

        // Add class
        noteCard.className = "note";

        // Insert HTML
        noteCard.innerHTML = `
            <p>${note}</p>

            <button
                class="delete"
                onclick="deleteNote(${index})">
                Delete
            </button>
        `;

        // Add note to container
        notesContainer.appendChild(noteCard);

    });

}


// ===============================
// Delete Note Function
// ===============================

// Removes one note from array
function deleteNote(index) {

    // Remove note at selected index
    notes.splice(index, 1);

    // Save updated array
    saveNotes();

    // Refresh notes on screen
    displayNotes();

}


// ===============================
// Add Note Button Event
// ===============================

addBtn.addEventListener("click", function () {

    // Remove extra spaces
    const text = noteInput.value.trim();

    // Prevent empty note
    if (text === "") {
        alert("Please write a note first!");
        return;
    }

    // Add new note at beginning
    notes.unshift(text);

    // Save notes
    saveNotes();

    // Display updated notes
    displayNotes();

    // Clear textarea
    noteInput.value = "";

});


// ===============================
// Initial Load
// ===============================

// Show saved notes when page opens
displayNotes();