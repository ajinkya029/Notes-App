# 📝 Notes App

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![LocalStorage](https://img.shields.io/badge/LocalStorage-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)
![Responsive](https://img.shields.io/badge/Responsive-Yes-success?style=for-the-badge)

A simple and responsive **Notes App** built using **HTML, CSS, and JavaScript**. This project allows users to create, view, and delete notes while storing them in the browser using **Local Storage**, ensuring that notes remain available even after refreshing or closing the browser.

---


## ✨ Features

- ➕ Add new notes
- 📄 Display all saved notes
- 🗑️ Delete notes
- 💾 Automatically save notes using Local Storage
- 🔄 Load saved notes when the page is refreshed
- 📱 Responsive design
- ⚡ Lightweight and beginner-friendly

---

## 🚀 Demo

Clone the repository and open `index.html` in your browser.

Or simply double-click the **index.html** file.

---

## 📂 Project Structure

```
notes-app/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## 🛠️ Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/notes-app.git
```

### 2. Navigate to the project

```bash
cd notes-app
```

### 3. Open the project

Simply open the **index.html** file in your favorite browser.

No installation required.

---

## ⚙️ How It Works

### Adding a Note

1. Enter your note in the textarea.
2. Click the **Add Note** button.
3. The note is instantly displayed.
4. The note is saved to Local Storage.

---

### Deleting a Note

1. Click the **Delete** button.
2. The selected note is removed.
3. Local Storage is automatically updated.

---

### Saving Notes

The app stores notes using the browser's **Local Storage**.

```javascript
localStorage.setItem("notes", JSON.stringify(notes));
```

---

### Loading Notes

Whenever the application starts, saved notes are retrieved.

```javascript
JSON.parse(localStorage.getItem("notes")) || [];
```

---

## 💻 Technologies Used

| Technology | Purpose |
|------------|---------|
| HTML5 | Structure |
| CSS3 | Styling |
| JavaScript (ES6) | Application Logic |
| Local Storage API | Data Persistence |

---

## 📸 Screenshots

### 🏠 Home Screen

![Home Screen](./screenshots/home.png)

---

### ➕ Adding and Deleting a Note

![Add Note](./screenshots/add-and-delete-note.png)

---

---

## 📚 Concepts Covered

This project demonstrates:

- HTML Forms
- DOM Manipulation
- Event Listeners
- JavaScript Arrays
- Functions
- Local Storage API
- JSON Methods
- Dynamic HTML Generation
- Responsive Design

---

## 🎯 Future Improvements

- ✏️ Edit notes
- 📌 Pin notes
- 🌙 Dark mode
- 🔍 Search notes
- 🏷️ Categories
- 📅 Date & Time
- 🎨 Color-coded notes
- 📤 Export notes
- 📥 Import notes
- 📱 Progressive Web App (PWA)
- ☁️ Cloud Sync

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch

```bash
git checkout -b feature-name
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push to GitHub

```bash
git push origin feature-name
```

5. Open a Pull Request

---

## ⭐ Support

If you found this project helpful, consider giving it a ⭐ on GitHub.

---

## 📄 License

This project is licensed under the **MIT License**.

Feel free to use, modify, and distribute it for learning and personal projects.

---

## 👨‍💻 Author

Developed with ❤️ using **HTML**, **CSS**, and **JavaScript**.