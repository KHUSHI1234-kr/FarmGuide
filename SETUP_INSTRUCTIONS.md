# Farmer Management System - Setup Instructions

## 🚀 Quick Start

### 1. Backend Setup (Flask Server)

1. **Navigate to the server directory:**
   ```bash
   cd server
   ```

2. **Install Python dependencies:**
   ```bash
   pip install Flask==2.3.3 Flask-CORS==4.0.0 scikit-learn pandas
   ```
   
   **Note:** If you encounter numpy installation errors, the packages are likely already installed in your Anaconda environment. You can skip this step and proceed to step 3.

3. **Generate model files:**
   - Open `server/crop.ipynb` in Jupyter Notebook
   - Run all cells to train the model and generate:
     - `dtr.pkl` (decision tree model)
     - `preprocessor.pkl` (preprocessor)
   - These files will be created in the `server/` directory automatically

4. **Start the backend server:**
   ```bash
   python app.py
   ```
   
   The backend will run on `http://localhost:5000`

### 2. Frontend Setup (React App)

1. **Navigate to the client directory:**
   ```bash
   cd client
   ```

2. **Install dependencies (if not already done):**
   ```bash
   npm install
   ```

3. **Start the React development server:**
   ```bash
   npm run dev
   ```
   
   The frontend will run on `http://localhost:5173`

### 3. Easy Development Setup

**Option A: Use the batch script (Windows):**
```bash
start-dev.bat
```

**Option B: Manual setup:**
- Open two terminal windows
- In first terminal: `cd server && python app.py`
- In second terminal: `cd client && npm run dev`

## 📁 Project Structure

```
Farmer_Management_System/
├── client/                 # React frontend
│   ├── src/
│   │   └── App.jsx        # Main app with dashboard and prediction
│   └── package.json
├── server/                 # Flask backend
│   ├── app.py             # Flask server with prediction API
│   ├── requirements.txt   # Python dependencies
│   ├── crop.ipynb         # Machine learning notebook
│   ├── yield_df.csv       # Dataset for training
│   ├── dtr.pkl           # [GENERATE FROM NOTEBOOK] Decision tree model
│   └── preprocessor.pkl  # [GENERATE FROM NOTEBOOK] Preprocessor model
├── start-dev.bat         # Development startup script
└── SETUP_INSTRUCTIONS.md # This file
```

## 🎯 Features Implemented

### ✅ Dashboard Features
- **Fullscreen layout** with horizontal navigation
- **Dropdown subheadings** for Profile, Crops, and Resources
- **Consistent layout** maintained across all sections

### ✅ Prediction Features
- **New "Predictions" tab** in the navigation
- **Comprehensive form** with all required fields:
  - Year, Temperature, Rainfall, Pesticides
  - Country/Area selection (100+ countries)
  - Crop type selection (40+ crops)
- **Real-time API integration** with Flask backend
- **Beautiful result display** with prediction output
- **Error handling** for connection issues

## 🔧 API Integration

The React frontend communicates with the Flask backend via:
- **Endpoint:** `http://localhost:5000/predict`
- **Method:** POST
- **Data Format:** JSON
- **Response:** Prediction result with input data

## 🚨 Important Notes

1. **Model Files Required:** You must add `dtr.pkl` and `preprocessor.pkl` to the server directory
2. **CORS Enabled:** Backend allows requests from frontend
3. **Error Handling:** Frontend shows helpful error messages if backend is not running
4. **Form Validation:** All form fields are required and validated

## 🎨 UI/UX Features

- **Responsive design** that works on different screen sizes
- **Loading states** during prediction
- **Success/Error feedback** for user actions
- **Dropdown menus** with hover effects
- **Consistent styling** matching the existing design system

## 🔍 Testing the Integration

1. Start both servers (backend on :5000, frontend on :5173)
2. Login to the dashboard
3. Click on "Predictions" in the navigation
4. Fill out the form with sample data
5. Click "Predict Crop Yield" to see the result

The prediction should work seamlessly between the React frontend and Flask backend!
