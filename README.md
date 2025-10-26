# Chatbot Project

This is a full-stack chatbot application consisting of:

- **chatbot-api**: A Flask backend server.
- **chatbot-ui**: A React frontend built with Vite.

## Prerequisites

Make sure you have the following installed:

- [Python 3.8+](https://www.python.org/downloads/)
- [Node.js (v18+ recommended)](https://nodejs.org/)
- [npm](https://www.npmjs.com/)
- [VS Code](https://code.visualstudio.com/) with Python and JavaScript/TypeScript extensions

---

## Project Structure

```

project-root/
│
├── chatbot-api/   # Flask backend
│   ├── app.py     # or main.py — your entry point
│   └── requirements.txt
│
└── chatbot-ui/    # React frontend (Vite)
└── package.json

````

---

## Backend Setup (Flask)

1. Open the project in VS Code.
2. Open a terminal and navigate to the backend directory:

    ```bash
    cd chatbot-api
    ```

3. (Recommended) Create and activate a virtual environment:

    ```bash
    python -m venv venv
    source venv/bin/activate  # On Windows: venv\Scripts\activate
    ```

4. Install Python dependencies:

    ```bash
    pip install -r requirements.txt
    ```

5. Create a `.env` file in `chatbot-api` with the following variables:

    ```
    PORT=8000
    SUPABASE_URL=your_supabase_url
    SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
    HF_TOKEN=your_huggingface_token
    ```

6. Run the Flask app (assuming `app.py` is your main file):

    ```bash
    flask run --host=0.0.0.0 --port=$PORT
    ```

    Or simply:

    ```bash
    python app.py
    ```

    Make sure `app.py` is configured to read from the `.env` file (e.g., using `python-dotenv`).

---

## Frontend Setup (React + Vite)

1. Open a new terminal and navigate to the frontend directory:

    ```bash
    cd chatbot-ui
    ```

2. Create a `.env` file in `chatbot-ui`:

    ```
    VITE_BACKEND_URL=http://localhost:8000
    ```

3. Install dependencies:

    ```bash
    npm install
    ```

4. Start the development server:

    ```bash
    npm run dev
    ```

    The app will typically be available at [http://localhost:5173](http://localhost:5173)

---

## Tips for Development in VS Code

- Run the frontend and backend in two separate terminal tabs.
- Use environment variable management extensions if needed.
- Recommended VS Code extensions:
  - Python
  - JavaScript/TypeScript
  - dotenv

---

