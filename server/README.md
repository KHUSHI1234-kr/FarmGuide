# Farmer Management System - Backend Server

This is the Flask backend server for the Farmer Management System that provides crop yield prediction functionality.

## Setup Instructions

### 1. Install Dependencies

Make sure you have Python 3.8+ installed, then install the required packages:

```bash
cd server
pip install -r requirements.txt
```

### 2. Generate Model Files

The server directory contains the necessary files:
- `crop.ipynb` - Machine learning notebook with training code
- `yield_df.csv` - Dataset for training the model

To generate the required model files:
1. Open `crop.ipynb` in Jupyter Notebook
2. Run all cells to train the model
3. This will generate:
   - `dtr.pkl` - The trained decision tree regressor model
   - `preprocessor.pkl` - The preprocessor used for feature transformation

### 3. Running the Server

```bash
cd server
python app.py
```

The server will start on `http://localhost:5000`

### 4. API Endpoints

- `GET /` - Health check and API info
- `GET /health` - Server health status
- `POST /predict` - Crop yield prediction

#### Prediction Request Format

```json
{
  "Year": 2024,
  "average_rain_fall_mm_per_year": 1200.5,
  "pesticides_tonnes": 150.5,
  "avg_temp": 25.5,
  "Area": "India",
  "Item": "Wheat"
}
```

#### Prediction Response Format

```json
{
  "prediction": 45000.25,
  "status": "success",
  "input_data": {
    "Year": 2024,
    "Area": "India",
    "Item": "Wheat",
    "average_rain_fall_mm_per_year": 1200.5,
    "pesticides_tonnes": 150.5,
    "avg_temp": 25.5
  }
}
```

## Development

The server uses Flask with CORS enabled to allow requests from the React frontend running on port 3000.

For production deployment, consider using a WSGI server like Gunicorn and proper environment configuration.
