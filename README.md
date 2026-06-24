# TaskFlow - Fullstack Task Manager Application

TaskFlow is a production-quality, elegant, and responsive fullstack Task Manager dashboard built with Django (backend) and React (frontend). It features a sleek glassmorphic UI, real-time status updates, database seeding capabilities, and comprehensive validation.

![TaskFlow Dashboard](screenshot.png)


## Tech Stack
- **Backend**: Python 3.x, Django, Django REST Framework, django-cors-headers, SQLite (Database)
- **Frontend**: React, Axios, Lucide Icons, Vanilla CSS (Glassmorphism design system)

---

## Folder Structure

```text
task-manager-fullstack/
├── README.md
├── backend/
│   ├── manage.py
│   ├── requirements.txt
│   ├── task_manager/
│   │   ├── __init__.py
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── wsgi.py
│   │   └── asgi.py
│   └── tasks/
│       ├── __init__.py
│       ├── admin.py
│       ├── apps.py
│       ├── models.py
│       ├── serializers.py
│       ├── views.py
│       ├── urls.py
│       ├── management/
│       │   ├── __init__.py
│       │   └── commands/
│       │       ├── __init__.py
│       │       └── seed_tasks.py
│       └── migrations/
│           └── __init__.py
└── frontend/
    ├── package.json
    ├── public/
    │   └── index.html
    └── src/
        ├── index.js
        ├── index.css
        ├── App.js
        ├── api.js
        └── components/
            ├── TaskForm.js
            ├── TaskFilter.js
            ├── TaskList.js
            └── TaskItem.js
```

---

## Setup and Running Instructions

### 1. Backend Setup

Follow these commands to configure the Python virtual environment, install dependencies, run database migrations, seed the database, and start the development server:

```bash
# Navigate to the backend directory
cd backend

# Create a virtual environment
python -m venv venv

# Activate the virtual environment
# On Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# On Windows (CMD):
.\venv\Scripts\activate.bat
# On macOS/Linux:
source venv/bin/activate

# Install backend dependencies
pip install -r requirements.txt

# Run migrations to initialize SQLite database
python manage.py migrate

# Seed the database with sample tasks
python manage.py seed_tasks

# Start the Django API server (runs on http://localhost:8000)
python manage.py runserver
```

### 2. Frontend Setup

Follow these commands to install dependencies and run the React app:

```bash
# Navigate to the frontend directory
cd frontend

# Install package dependencies
npm install

# Start the React development server (runs on http://localhost:3000)
npm start
```

---

## Git Commands

To initialize a git repository and make the initial commit, run:

```bash
# From the project root (task-manager-fullstack/)
git init
git add .
git commit -m "Initial Commit"
```

---

## API Documentation

### Base URL: `http://localhost:8000`

- `GET /api/tasks/`: Retrieve all tasks, ordered by creation date (descending).
- `GET /api/tasks/?status=<status>`: Retrieve tasks filtered by status.
  - Allowed status values: `pending`, `in_progress`, `done`.
  - Passing an invalid status value returns **HTTP 400 Bad Request** with a JSON error message.
- `POST /api/tasks/`: Create a new task.
  - Required fields: `title` (cannot be empty or only spaces).
  - Optional fields: `description`.
- `PATCH /api/tasks/<id>/`: Update a task's status.
  - Allowed status changes: `pending`, `in_progress`, `done`.
