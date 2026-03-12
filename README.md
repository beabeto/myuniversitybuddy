
---

# MyUniversityBuddy – Assignment 1 Documentation

## 1. Project Overview

**Assignment Goal:** Implement two small features in the MyUniversityBuddy app that work locally and improve usability.

**Selected Features:**

1. **Student Profile Card** – View basic student information.
2. **Study Notes / Todo Feature** – Add, view, and delete study notes or tasks.

---

## 2. Mini Specs

### Feature 1: Student Profile Card

**Purpose:** Display student profile information in one place.

**Expected User:** Students using MyUniversityBuddy.

**Main Functionality:**

* Shows student name, course, year level, and email.
* Readable card layout.

**Acceptance Criteria:**

1. Display all student details correctly.
2. Appears on the Profile page.
3. Layout is clear and organized.

---

### Feature 2: Study Notes / Todo Feature

**Purpose:** Allow students to manage study reminders.

**Expected User:** Students keeping track of tasks.

**Main Functionality:**

* Add a note or task.
* Display the list of notes.
* Delete completed tasks.

**Acceptance Criteria:**

1. Users can add new notes.
2. Notes immediately appear in the list.
3. Users can delete completed notes.

---

## 3. Implementation

**Feature 1: Student Profile Card**

* Created a React component called `ProfileCard`.
* Pulled user data (name, course, year level, email) from the local state or a mock API.
* Added CSS for a clean card layout.

**Feature 2: Study Notes / Todo Feature**

* Created a React component called `StudyNotes`.
* Added `addNote` and `deleteNote` functions to manage tasks.
* Notes stored in local state (no internet required).
* Added buttons and input fields for interaction.

---

## 4. Problems / Challenges Encountered

* Integrating new components into existing pages without breaking the layout.
* Making the card and notes visually appealing and readable.
* Ensuring the todo list updated immediately when adding/deleting tasks.

---

## 5. Screenshots

*(Include actual screenshots here – 2 to 6 images)*

1. Profile Card Page
2. Todo / Notes Page
3. Adding a Task
4. Task List Display

*(Optional: highlight buttons, input fields, or interactions with annotations)*

---

## 6. Git Workflow & Commits

**Example Branches and Commits:**

```bash
git checkout -b feature/profile-card
git commit -m "Add Student Profile Card component"

git checkout -b feature/study-notes
git commit -m "Add Study Notes / Todo component"
git commit -m "Implement add and delete functionality for notes"
git commit -m "Style profile card and notes page"
```

**Notes:** Clear commit messages show progress and structure of work.

---

