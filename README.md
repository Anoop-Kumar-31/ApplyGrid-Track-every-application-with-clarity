# ApplyGrid — Track Every Application with Clarity

ApplyGrid is an intentionally minimal, high-performance job application tracker. It is designed to mimic the raw efficiency and friction-free speed of a spreadsheet (like Microsoft Excel or Google Sheets), but backed by a local relational database to keep your data organized and structured.

---

### 🛡️ Local-First: Zero-Cloud, Zero Data Leaks

Unlike modern trackers that store your sensitive information on remote servers, **ApplyGrid guarantees absolute privacy**. 

* **No Data Leaves Your PC**: Your database (`tracker.sqlite`) lives entirely in the application directory on your local drive. 
* **Zero Third-Party Servers**: There are no cloud syncs, no tracking pixels, and no analytics packages.
* **Maximum Security**: Since there are no online databases or logins, your job hunting progress, contact details, notes, and strategies are protected from online data breaches or corporate leaks. 

---

## Why ApplyGrid?

* **Spreadsheet feel**: Built as a clean, editable grid. Move fast, make changes inline, and log details without clicking through dozens of pages.
* **Intentionally Minimal**: Professional black-and-white layout. Colors are strictly reserved for status count chips and checked states to avoid cognitive overload and help you spot key metrics instantly.
* **100% Local & Private**: No sign-ups, no tracking, and no external APIs. Your data is stored locally in a `tracker.sqlite` file right inside the project folder.
* **Auto-Sync**: Modifications automatically update the local SQLite database in the background via debounced saves, preventing constant reloading.
* **Fully Responsive**: Transitions into a clean card layout on mobile devices so you can track on the go, while maintaining the powerful table grid view on desktop.

---

## Features

- **Inline Editing**: Modify company names, contact people, messages, custom categories, date sent, follow-ups, and responses directly from the table.
- **Dynamic Stats Bar**: Distinct, color-coded status chips displaying real-time metrics for total applications, messages sent, responses received, pending follow-ups, and completed entries.
- **Custom Categories**: Add your own company types (e.g., *Product*, *SaaS*, *Agency*, etc.) directly from the dropdown menu.
- **Styled Modals & Popups**: Custom dialog forms and delete confirmation alerts that fit the minimal theme (no native browser popups).
- **Instant Search**: Search through applications instantly by company, contact person, type, or response status.

---

## Tech Stack

- **Frontend**: React, Vite, Vanilla CSS (Modern CSS variables, responsive breakpoints).
- **Backend**: Node.js, Express.
- **Database**: SQLite (via `better-sqlite3`).

---

## Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Anoop-Kumar-31/ApplyGrid-Track-every-application-with-clarity.git
   cd ApplyGrid-Track-every-application-with-clarity
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development servers**:
   ```bash
   npm run dev
   ```
   This command uses `concurrently` to launch:
   - The Express API backend on [http://localhost:3001](http://localhost:3001)
   - The Vite dev server on [http://localhost:5173](http://localhost:5173)

   The local database file (`tracker.sqlite`) will be created automatically in your project root folder upon startup.

---

## Project Structure

```text
├── server/
│   ├── database.js     # SQLite schema configuration & better-sqlite3 queries
│   └── index.js        # Express REST API endpoints
├── src/
│   ├── components/     # Modals, tables, badges, and layout parts
│   ├── App.jsx         # Application state management & API hooks
│   ├── api.js          # Fetch request wrappers to backend
│   ├── index.css       # Clean black-and-white design system
│   └── main.jsx        # React DOM entrypoint
├── index.html          # HTML template
├── tracker.sqlite      # Your local SQLite database (created on startup)
└── package.json        # Project scripts & dependencies
```
