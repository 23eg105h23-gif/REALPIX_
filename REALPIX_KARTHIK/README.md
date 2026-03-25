# REALPIX - AI-Based Fake & AI-Generated Image Detection System

REALPIX is a professional-grade forensic analysis platform designed to distinguish between authentic photographs and manipulated or AI-generated imagery. It utilizes pixel-level variance mapping and noise pattern analysis to provide high-confidence authenticity reports.

## 🚀 Features

- **Secure Authentication**: JWT-based login and registration system.
- **Forensic Engine**: Custom image analysis logic detecting AI signatures and edits.
- **Interactive Dashboard**: Track scan history and detailed forensic reports.
- **Modern UI**: Dark-mode, glassmorphism design optimized for desktop.
- **Detailed Reports**: confidence scores and technical breakdown of every scan.

## 🛠️ Technology Stack

- **Backend**: Node.js, Express.js
- **Database**: SQLite (via `better-sqlite3`)
- **Image Processing**: `sharp` library for pixel manipulation.
- **Frontend**: Vanilla HTML5, CSS3 (Modern UI patterns), JavaScript (ES6+).

## 📂 Project Structure

```text
REALPIX/
├── backend/
│   ├── controllers/      # Route handlers (Auth, Detection)
│   ├── routes/           # API Endpoints
│   ├── services/         # Core AI detection logic
│   ├── database/         # SQLite initialization
│   ├── uploads/          # Physical image storage
│   ├── server.js         # Entry point
│   └── package.json
└── frontend/
    ├── css/              # Global design system
    ├── js/               # API and frontend logic
    ├── index.html        # Landing page
    ├── dashboard.html    # User area
    ├── upload.html       # Analysis interface
    └── results.html      # Forensic reports
```

## 🧪 Forensic Logic Explained

The system uses three primary deterministic methods for detection:

1.  **Noise Pattern Analysis**: Real digital cameras produce a consistent "sensor noise" across the image. AI models (GANs and Diffusion) often produce "latent noise" that follows different statistical distributions. We calculate the pixel variance to detect these anomalies.
2.  **Edge Smoothness (Texture Analysis)**: AI-generated images frequently exhibit unnaturally smooth gradients or "perfect" edges. Real photos have microscopic texture variations. We use a custom convolution kernel to determine edge density.
3.  **Error Level Analysis (ELA)**: Detecting the difference in compression levels across the image. Manual edits (Photoshop) usually involve re-saving portions of an image, leaving behind detectable ELA signatures.

## 🏁 How to Run

### Backend Setup
1. Open a terminal in the `backend/` folder.
2. Run `npm install` to install dependencies.
3. Run `node server.js` to start the API (Default: Port 5000).

### Frontend Setup
1. Simply open `frontend/index.html` in any modern web browser.
2. Ensure the backend is running for authentication and analysis features to work.

## 📜 Academic Note
This project is suitable for a 4-1 minor project submission. The code is well-commented and the logic is explainable for viva/trainer reviews.
