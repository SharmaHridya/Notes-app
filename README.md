Notes App

A modern Notes Management application built with React, Redux Toolkit, and Tailwind CSS. The application allows users to create, organize, search, and manage notes efficiently with features such as pinning, categorization, tags, filtering, and local persistence.

Features

Core Functionality

* Create notes
* Edit existing notes
* Delete notes
* Duplicate notes
* Delete all notes

Organization

* Pin notes to keep them at the top
* Mark notes as important
* Categorize notes (Study, Work, Personal, Other)
* Add multiple tags to notes
* Color-code notes for better visual organization

Search & Filtering

* Real-time text search
* Filter by category
* Filter by tags
* Filter important notes
* Filter pinned notes
* Combine multiple filters simultaneously

Sorting

* Newest First
* Oldest First
* Alphabetical (A-Z)
* Alphabetical (Z-A)

Productivity Features

* Character count
* Word count
* Creation timestamp
* Last modified timestamp
* Note statistics dashboard

Trash Management

* Soft delete notes to Trash
* Restore deleted notes
* Permanently delete notes
* Empty Trash

Undo & Redo

* Undo note actions
* Redo previously undone actions

Persistence

* Automatic localStorage saving
* State restoration on page refresh

User Experience

* Responsive design
* Clean card-based interface
* Tailwind CSS styling
* Helpful empty states
* Visual badges for categories, tags, pinned, and important notes

⸻

Tech Stack

* React
* Redux Toolkit
* React Redux
* Tailwind CSS
* JavaScript (ES6+)
* Local Storage API

⸻

Project Structure

src/
├── app/
│   └── store.js
├── features/
│   └── NotesSlice.js
├── components/
│   ├── NoteForm.jsx
│   ├── Notes.jsx
│   ├── SearchBar.jsx
│   ├── FilterPanel.jsx
│   ├── Statistics.jsx
│   ├── Trash.jsx
│   └── NoteCard.jsx
├── App.jsx
└── main.jsx

⸻

Installation

Clone the repository:

git clone <repository-url>

Navigate into the project directory:

cd notes-app

Install dependencies:

npm install

Start the development server:

npm run dev

⸻

Learning Outcomes

This project demonstrates:

* Redux Toolkit state management
* React Hooks
* CRUD operations
* Derived state and selectors
* Search and filtering
* State persistence
* Component composition
* Responsive UI development
* Local storage integration

⸻

Future Improvements

* User authentication
* Cloud synchronization
* Markdown support
* File attachments
* Reminders and notifications
* Export notes as PDF
* Import/Export notes
* Drag-and-drop note organization
* Dark mode

⸻

Author

Built as a React + Redux Toolkit learning project to practice modern frontend development concepts.