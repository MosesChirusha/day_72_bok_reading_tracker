# Day 72: Book Reading Tracker (Education)

A simple, personal reading tracker that helps you set yearly goals, log books, and track pages read. All data is saved in your browser – no accounts, no internet required.

## Overview

**Day 72** of the 90 Days Challenge addresses a common educational and cultural issue: **low reading culture**. Many people want to read more but lack motivation, forget to track their progress, or don't have a clear goal. This project provides a **personal reading tracker** that helps users set a yearly book goal, log books they're reading, and monitor their page‑by‑page progress.

The tracker includes:
- A configurable yearly goal (e.g., 12 books per year)
- A list of books with title, author, total pages, and pages read
- Simple controls to increment or decrement pages read
- Automatic completion marking when a book is finished
- Visual progress bars for each book and overall goal
- Persistent storage using `localStorage` – your data stays in your browser

## Features

### Core Functionality
- **Yearly Goal Setting** – Set a target number of books to read per year.
- **Add Books** – Enter title, author, and total pages.
- **Track Reading** – Use `+10` and `-10` buttons to adjust pages read per book.
- **Auto‑Complete** – When pages read reaches total pages, the book is automatically marked as completed.
- **Manual Complete** – A “complete” button appears when you've finished a book (optional).
- **Progress Bars** – Visual indicators for each book and overall goal.
- **Stats** – Displays books completed vs. goal, and total pages read.
- **Delete Books** – Remove individual books or clear all data.

### User Experience
- **Warm, Bookish UI** – Earthy tones and rounded cards create a cozy reading feel.
- **Mobile‑Responsive** – Works on phones, tablets, and desktops.
- **Instant Updates** – Every action (add, adjust, delete) updates stats and progress bars immediately.
- **Offline Ready** – After the first load, everything works without internet.
- **No Accounts or Tracking** – Complete privacy; data never leaves your browser.

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **HTML5** | Structure and semantics |
| **CSS3** | Styling, progress bars, responsive layout |
| **Vanilla JavaScript** | All logic: adding/removing books, adjusting pages, goal management, localStorage sync |
| **localStorage** | Persistent client‑side storage of books and goal |

The entire application is a single HTML file – no frameworks, no dependencies, no build steps.
