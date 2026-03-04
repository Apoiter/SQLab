# ⚡ SQLab — Browser-Based SQL Learning Playground

![Python](https://img.shields.io/badge/Python-3.11+-3776AB?style=flat&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-009688?style=flat&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-18+-61DAFB?style=flat&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5+-646CFF?style=flat&logo=vite&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-In--Memory-003B57?style=flat&logo=sqlite&logoColor=white)
![Claude](https://img.shields.io/badge/Powered%20by-Claude%20AI-D97706?style=flat)

SQLab is a browser-based SQL learning playground with a VS Code-style Monaco editor, three rich Indian datasets (IPL cricket, Bollywood box office, Zomato food orders), 15 progressive challenges, and an AI-powered query explainer backed by Claude. Each browser session gets a fully isolated, sandboxed SQLite database — no accounts needed.

---

## 📸 Screenshots

> _Add screenshots here after running the app_

| Dataset Picker | SQL Editor | AI Explainer |
|---|---|---|
| `screenshots/picker.png` | `screenshots/editor.png` | `screenshots/explainer.png` |

---

## 🚀 Local Setup

### Prerequisites
- Python 3.11+
- Node.js 18+
- An Anthropic API key ([get one here](https://console.anthropic.com))

### 1. Clone & configure environment

```bash
git clone https://github.com/your-username/sqlab.git
cd sqlab

# Copy the env template
cp .env.example .env

# Edit .env and add your Anthropic API key
nano .env  # or use your editor
```

### 2. Start the backend

```bash
cd backend

# Create a virtual environment (recommended)
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the FastAPI server
uvicorn main:app --reload --port 8000
```

The API will be live at `http://localhost:8000`.  
Docs available at `http://localhost:8000/docs`.

### 3. Start the frontend

```bash
cd frontend

# Install dependencies
npm install

# Start the Vite dev server
npm run dev
```

Open `http://localhost:5173` in your browser. 🎉

---

## 🗂️ How to Add a New Dataset

1. **Create the seed file** in `backend/datasets/`:

```python
# backend/datasets/mydata.py

MYDATA_SCHEMA = {
    "table1": ["col1", "col2", "col3"],
}

SEED_SQL = """
CREATE TABLE table1 (...);
INSERT INTO table1 VALUES (...);
"""
```

2. **Register it** in `backend/datasets/__init__.py`:

```python
from .mydata import SEED_SQL as MYDATA_SEED, MYDATA_SCHEMA

DATASETS = {
    ...
    "mydata": {"seed": MYDATA_SEED, "schema": MYDATA_SCHEMA},
}
```

3. **Add dataset info** in `frontend/src/data/challenges.js`:

```js
export const DATASET_INFO = {
  ...
  mydata: {
    name: 'My Dataset',
    emoji: '📊',
    description: 'Description of the dataset',
    tables: ['table1'],
    color: '#06b6d4',
  },
}
```

4. **Add challenges** to `CHALLENGES.mydata` in the same file (see existing examples for structure).

---

## 🎯 How to Add a New Challenge

Open `frontend/src/data/challenges.js` and add to the appropriate dataset array:

```js
{
  id: 'mydata_6',                    // Unique ID
  title: 'My New Challenge',
  description: 'Write a query that...',
  difficulty: 'Medium',              // Easy | Medium | Hard
  expectedColumns: ['col1', 'col2'], // Expected output column names
  hints: [
    'Conceptual hint — think about...',
    'Structural hint — your query needs SELECT x FROM y...',
    'Near-solution — try: SELECT x FROM y WHERE z...',
  ],
},
```

No backend changes needed — challenges are served entirely from the frontend.

---

## 🧱 Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, Vite, Tailwind CSS |
| Code Editor | Monaco Editor (@monaco-editor/react) |
| Backend | Python 3.11, FastAPI, Uvicorn |
| Database | SQLite (in-memory, per-session) |
| AI | Anthropic Claude (claude-sonnet-4-6) |
| HTTP Client | Axios |
| Session IDs | uuid |

---

## 🔐 Security Notes

- **Only SELECT queries are allowed** in the query runner. INSERT, UPDATE, DELETE, DROP, CREATE, and other DDL/DML statements are blocked and return a clear error.
- Each session has a **fully isolated in-memory SQLite database** — one user's queries cannot affect another's.
- Sessions are **ephemeral** — data is lost when the backend restarts (by design).
- API keys are stored in `.env` (never committed to git).

---

## 📁 Project Structure

```
sqlabproject/
├── backend/
│   ├── main.py               # FastAPI app + all endpoints
│   ├── db_manager.py         # Session sandboxing + query safety
│   ├── query_explainer.py    # Claude AI integration
│   ├── hint_engine.py        # Hint logic stub
│   ├── datasets/
│   │   ├── __init__.py       # Dataset registry
│   │   ├── ipl.py            # IPL cricket data
│   │   ├── bollywood.py      # Bollywood box office data
│   │   └── zomato.py         # Zomato food orders data
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.jsx           # Main layout + state
│   │   ├── api.js            # Backend API calls
│   │   ├── components/
│   │   │   ├── Editor.jsx        # Monaco SQL editor
│   │   │   ├── ResultsTable.jsx  # Query results
│   │   │   ├── DatasetPicker.jsx # Dataset + challenge list
│   │   │   ├── ChallengePanel.jsx# Challenge details + schema
│   │   │   ├── HintPanel.jsx     # Progressive hints
│   │   │   └── ExplainerPanel.jsx# AI query explanation
│   │   └── data/
│   │       └── challenges.js # All challenges + hints
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── .env.example
├── .gitignore
└── README.md
```

---

## 🤝 Contributing

PRs welcome! Ideas for improvement:
- Add more datasets (Cricket World Cup, IPL auctions, Stock market)
- Add query history per session
- Add a "Did I get it right?" validator
- Add leaderboard for challenge completion times

---

## 📄 License

MIT
