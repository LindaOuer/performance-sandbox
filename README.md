# Performance Education Sandbox 🎯

A MERN stack application with intentional performance bottlenecks designed for educational purposes. This project demonstrates common web performance issues that students can identify and fix.

## 📋 Project Overview

This sandbox includes:
- **Frontend (React + Vite)**: Dashboard with performance issues (LCP, INP, CLS)
- **Backend (Node.js + Express)**: API with TTFB bottlenecks
- **AI Service (Python + FastAPI)**: Simulated heavy model loading
- **Database (MongoDB)**: Unindexed queries on large collections

## 🚨 Intentional Performance Issues

### Frontend Issues
- **LCP (Largest Contentful Paint)**:
  - 5MB+ hero image without width/height attributes
  - Blocking scripts in `<head>` without `defer` or `async`
  
- **INP (Interaction to Next Paint)**:
  - Search input triggers 400ms+ synchronous blocking loop
  - 1,000 items re-render on every keystroke
  
- **CLS (Cumulative Layout Shift)**:
  - Ad banner injected after 3 seconds without reserved space
  - Dynamic comments loading pushes footer down

### Backend Issues
- **High TTFB**: Unindexed MongoDB queries on 50,000+ documents
- **Blocking Event Loop**: Heavy CPU calculations in route handlers
- **Python AI Service**: Model reloaded on every request instead of at startup

## 📊 Understanding the Data Generated

This application generates data in multiple locations to simulate real-world performance scenarios:

### Data Sources Summary

| Data Source | Count | Location | Purpose | Performance Issue |
|------------|-------|----------|---------|-------------------|
| **MongoDB Items** | 50,000 | Backend Database | TTFB testing | Unindexed query causes full collection scan |
| **Frontend List** | 1,000 | Browser Memory (React State) | INP testing | No virtualization, all items re-render |
| **AI Analysis** | On-demand | Python FastAPI Service | API latency | Model reloads on every request (2s delay) |
| **Comments** | 4 | Hardcoded in React | CLS testing | Delayed load without skeleton/reserved space |

### 1. Backend MongoDB Data (50,000 Items)

**Created by**: `POST /api/seed` endpoint  
**Query endpoint**: `GET /api/data`

```javascript
// Each document structure:
{
  name: "Item 0" ... "Item 49999",
  description: "This is a description for item X with some random text...",
  value: 0.0 - 1000.0 (random number),
  createdAt: Date (timestamp)
}
```

**Performance bottleneck**: The `/api/data` endpoint queries for items where `value > 500` without any database index, forcing MongoDB to scan all 50,000 documents.

### 2. Frontend Mock Data (1,000 Items)

**Created by**: React `App.jsx` component on load  
**Stored in**: Browser memory (component state)

```javascript
// Each item structure:
{
  name: "Analysis Item 1" ... "Analysis Item 1000",
  description: "This is a detailed analysis report for item X...",
  score: 0.0 - 100.0 (random number)
}
```

**Performance bottleneck**: All 1,000 items re-render on every keystroke in the search box (no React.memo, no virtualization).

### 3. AI Service Analysis Data

**Created by**: Python FastAPI `/analyze` endpoint  
**Triggered by**: POST requests to the service

```javascript
// Response structure:
{
  analysis: "Processed X bytes with Heavy Model Instance",
  score: 0.0 - 1.0 (random),
  sentiment: "Positive" | "Negative" | "Neutral" (random)
}
```

**Performance bottleneck**: The "AI model" is reloaded (2-second sleep) on every single request instead of being loaded once at startup.

### 4. Comments Data (4 Items)

**Created by**: Hardcoded array in React `Comments` component  
**Loaded after**: 2-second delay

```javascript
// Hardcoded comments:
[
  { user: 'John Doe', text: 'Great analysis! This is very helpful.' },
  { user: 'Jane Smith', text: 'I found some interesting patterns here.' },
  // ... 2 more comments
]
```

**Performance bottleneck**: Comments load after a delay without reserving space or showing a skeleton, causing the page layout to shift.

### Key Takeaway

- **MongoDB data (50k)** → Server/Database performance testing
- **React list (1k)** → UI rendering performance testing  
- **AI service** → External API latency testing
- **Comments** → Layout stability testing

All data is **mock/generated** for educational purposes only.

## 🛠️ Prerequisites

Before running this project, ensure you have installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **Python** (v3.9 or higher) - [Download](https://www.python.org/)
- **MongoDB** (v6 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **npm** (comes with Node.js)
- **pip** (comes with Python)

## 📦 Installation & Setup

### Step 1: Clone/Navigate to the Project Directory

```bash
cd "/home/linda/Documents/Esprit/2025-2026/Performance Workshop/performance-sandbox"
```

### Step 2: Start MongoDB

Open a new terminal and start MongoDB:

```bash
# Start MongoDB service (Ubuntu/Debian)
sudo systemctl start mongod

# OR if you have MongoDB installed locally without systemd
mongod --dbpath ~/data/db
```

Verify MongoDB is running on `mongodb://localhost:27017`

### Step 3: Setup & Start Backend (Node.js/Express)

Open a new terminal:

```bash
# Navigate to backend directory
cd "/home/linda/Documents/Esprit/2025-2026/Performance Workshop/performance-sandbox/backend"

# Install dependencies (if not already done)
npm install

# Start the server
node server.js
```

Expected output:
```
Server running on port 5000
MongoDB Connected
```

### Step 4: Seed the Database (Important!)

In another terminal or using an API tool like `curl`:

```bash
curl -X POST http://localhost:5000/api/seed
```

Expected response:
```json
{"message":"Database seeded with 50,000 items"}
```

This creates 50,000 documents in MongoDB to demonstrate the unindexed query bottleneck.

### Step 5: Setup & Start Python AI Service

Open a new terminal:

```bash
# Navigate to AI service directory
cd "/home/linda/Documents/Esprit/2025-2026/Performance Workshop/performance-sandbox/ai-service"

# Create virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start the FastAPI service
python main.py
```

Expected output:
```
INFO:     Started server process
INFO:     Uvicorn running on http://0.0.0.0:8000
```

### Step 6: Setup & Start Frontend (React)

Open a new terminal:

```bash
# Navigate to frontend directory
cd "/home/linda/Documents/Esprit/2025-2026/Performance Workshop/performance-sandbox/frontend"

# Install dependencies (if not already done)
npm install

# Start the development server
npm run dev
```

Expected output:
```
  VITE v5.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 7: Open the Application

Open your browser and navigate to: **http://localhost:5173/**

## 🧪 Testing the Performance Issues

### Test 1: LCP (Largest Contentful Paint)

**What to test:**
1. Open Chrome DevTools (F12)
2. Go to "Network" tab
3. Reload the page
4. Observe:
   - Large hero image loads slowly
   - Blocking scripts delay page rendering

**How to verify:**
- Run Lighthouse audit (DevTools > Lighthouse)
- Check "Performance" score - should be poor
- Look at "Largest Contentful Paint" metric - should be >2.5s

**Expected behavior:** Page takes several seconds to render due to blocking scripts and large image.

---

### Test 2: INP (Interaction to Next Paint)

**What to test:**
1. Find the search input field
2. Type slowly in the search box
3. Observe:
   - UI freezes on every keystroke
   - Noticeable lag before character appears

**How to verify:**
- Open DevTools > Performance
- Click "Record"
- Type in search box
- Stop recording
- Look for long tasks (red corners on bars)

**Expected behavior:** Each keystroke blocks the main thread for 400ms+, making typing feel sluggish and unresponsive.

---

### Test 3: CLS (Cumulative Layout Shift)

**What to test:**
1. Load the page
2. Start scrolling down slowly
3. Wait 3 seconds
4. Observe:
   - Ad banner suddenly appears at top
   - Entire page content jumps down
   - Comments section appears and pushes footer down

**How to verify:**
- Run Lighthouse audit
- Check "Cumulative Layout Shift" score - should be poor (>0.25)

**Expected behavior:** Page content shifts unexpectedly after load, creating a jarring user experience.

---

### Test 4: Backend TTFB & Database Performance

**What to test:**
1. Open DevTools > Network tab
2. In the application, the dashboard loads data from `/api/data`
3. Check the request timing

**How to verify:**

```bash
# Test the API directly
curl -w "\nTime to First Byte: %{time_starttransfer}s\nTotal Time: %{time_total}s\n" http://localhost:5000/api/data
```

**Expected behavior:** Request takes several seconds due to unindexed MongoDB query on 50,000 documents.

---

### Test 5: Backend Event Loop Blocking

**What to test:**

```bash
# Make a request to the heavy calculation endpoint
curl http://localhost:5000/api/heavy-calculation
```

**How to verify:**
- While the calculation is running, try making another request
- The second request will be delayed

**Expected behavior:** Heavy calculation blocks Node.js event loop for ~1 second, preventing other requests from being processed.

---

### Test 6: Python AI Service Bottleneck

**What to test:**

```bash
# Test the AI service directly
time curl -X POST http://localhost:8000/analyze \
  -H "Content-Type: application/json" \
  -d '{"text":"Sample analysis data"}'
```

**How to verify:**
- Check the Python service terminal logs
- Should see "Loading heavy model..." on EVERY request

**Expected behavior:** Each request takes 2+ seconds because the model is reloaded instead of being cached.

---

## 📊 Performance Metrics Reference

| Metric | Good | Poor (This App) | Issue Location |
|--------|------|-----------------|----------------|
| **LCP** | <2.5s | >4s | Frontend - Hero image, blocking scripts |
| **INP** | <200ms | >400ms | Frontend - Search input handler |
| **CLS** | <0.1 | >0.25 | Frontend - Ad banner, comments |
| **TTFB** | <600ms | >2s | Backend - Unindexed DB query |
| **API Response** | <1s | >2s | Python - Model reload |

## 🎓 Learning Objectives

Students should learn to identify and fix:

1. **Image Optimization**
   - Add proper `width`/`height` attributes
   - Use responsive images
   - Compress and optimize images

2. **Script Loading**
   - Use `defer` or `async` for non-critical scripts
   - Remove unnecessary blocking scripts

3. **React Performance**
   - Use `React.memo()` for expensive components
   - Implement `useCallback()` for event handlers
   - Use virtualization for long lists
   - Debounce/throttle user input

4. **Layout Stability**
   - Reserve space for dynamic content
   - Use skeleton screens
   - Avoid injecting content without space reservation

5. **Database Optimization**
   - Add indexes to frequently queried fields
   - Limit query results
   - Use pagination

6. **Server Performance**
   - Offload heavy calculations to worker threads
   - Cache expensive operations
   - Load models/resources at startup, not per-request

## 🐛 Architecture Summary

```
┌─────────────────────────────────────────────────────────┐
│                     Frontend (React)                    │
│  - Large unoptimized images                             │
│  - Blocking scripts                                     │
│  - Unoptimized list rendering                           │
│  - Layout shifts                                        │
└────────────────────┬────────────────────────────────────┘
                     │ HTTP Requests
                     ↓
┌─────────────────────────────────────────────────────────┐
│              Backend (Node.js/Express)                  │
│  - Unindexed MongoDB queries                            │
│  - Blocking event loop calculations                     │
│  - Proxies to AI service                                │
└────────────────────┬────────────────────────────────────┘
                     │ HTTP Requests
                     ↓
┌─────────────────────────────────────────────────────────┐
│            AI Service (Python/FastAPI)                  │
│  - Reloads model on every request                       │
│  - Simulates heavy AI processing                        │
└─────────────────────────────────────────────────────────┘
```

## 🔧 Quick Start (All Services)

For convenience, here's a script to check all services are running:

```bash
# Check if all services are responding
echo "Testing Backend..."
curl -s http://localhost:5000/api/data > /dev/null && echo "✓ Backend OK" || echo "✗ Backend failed"

echo "Testing AI Service..."
curl -s http://localhost:8000/docs > /dev/null && echo "✓ AI Service OK" || echo "✗ AI Service failed"

echo "Testing Frontend..."
curl -s http://localhost:5173 > /dev/null && echo "✓ Frontend OK" || echo "✗ Frontend failed"
```

## 📝 Notes

- This application is **intentionally poorly optimized** for educational purposes
- Do NOT use this code as a template for production applications
- All performance issues are clearly marked in code comments
- Students should analyze and fix these issues as part of their learning

## 🆘 Troubleshooting

**MongoDB connection failed:**
```bash
# Make sure MongoDB is running
sudo systemctl status mongod

# Or check if process is running
ps aux | grep mongod
```

**Port already in use:**
```bash
# Find and kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Find and kill process on port 8000
lsof -ti:8000 | xargs kill -9
```

**Python virtual environment issues:**
```bash
# Deactivate and recreate
deactivate
rm -rf venv
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

---

**Happy Performance Testing! 🚀**
