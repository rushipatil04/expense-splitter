# Expense Splitter (React + Flask)

A simple, real-life app to split expenses with friends. Frontend: React (Vite + Tailwind). Backend: Flask.

## Quick Start

### 0) Prereqs (Mac M1)
- Python 3.10+ : `python3 --version`
- Node.js 18+  : `node -v` and `npm -v`
- If needed, install:
  - Homebrew: `/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"`
  - Python: `brew install python`
  - Node: `brew install node@20`
  - Xcode tools (if prompted): `xcode-select --install`

### 1) Backend (Flask)
```bash
cd backend
python3 -m venv venv
source venv/bin/activate    # On Mac/Linux
pip install -r requirements.txt
python app.py               # runs on http://127.0.0.1:5050
```

### 2) Frontend (React + Vite + Tailwind)
```bash
cd ../frontend
npm install
# (Optional) create .env and set API if you changed backend port)
# echo 'VITE_API_URL=http://127.0.0.1:5050' > .env
npm run dev                 # opens http://127.0.0.1:5173
```

Open http://127.0.0.1:5173 in your browser.

### Troubleshooting
- **Port already in use**: Change Flask port in `backend/app.py` and update `VITE_API_URL` in `frontend/.env`.
- **CORS error**: Make sure backend is running before clicking "Split Expenses".
- **`npm` not found**: Install Node.js as shown above.
- **`pip` build errors on M1**: Run `xcode-select --install`, then try again.

