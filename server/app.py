from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
from datetime import datetime
import pickle
import os
import numpy as np

app = Flask(__name__)
CORS(app)

# ---------------- Load ML Models ----------------
try:
    dtr = pickle.load(open('dtr.pkl', 'rb'))
    preprocessor = pickle.load(open('preprocessor.pkl', 'rb'))
    print("✅ Models loaded successfully!")
except FileNotFoundError:
    dtr = None
    preprocessor = None
    print("⚠️ Model files not found!")

# ---------------- MySQL Connection ----------------
def get_db_connection():
    conn = mysql.connector.connect(
        host="localhost",
        user="root",
        password="rairiya12",
        database="farmdb"
    )
    print("✅ Connected to:", conn.database)
    return conn


# ---------------- Helper: Fetch all farmers with their crops ----------------
def fetch_all_farmers():
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT id, name, email FROM users WHERE role = 'farmer'")
    farmers = cursor.fetchall()

    cursor.execute("""
        SELECT item AS crop, area, year, avg_temp,
               average_rain_fall_mm_per_year, pesticides_tonnes, predicted_yield
        FROM crops
    """)
    all_crops = cursor.fetchall()

    # You can adjust this logic later to match farmer_id
    for farmer in farmers:
        farmer['crops'] = all_crops

    cursor.close()
    conn.close()
    return farmers


# ---------------- Health Check ----------------
@app.route('/health')
def health():
    return jsonify({
        "status": "healthy",
        "models_loaded": dtr is not None and preprocessor is not None
    })


# ---------------- Signup ----------------
@app.route('/signup', methods=['POST'])
def signup():
    data = request.get_json()
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')
    role = data.get('role', 'farmer')

    if not name or not email or not password:
        return jsonify({"error": "All fields are required"}), 400

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute("SELECT id FROM users WHERE email=%s", (email,))
    if cursor.fetchone():
        cursor.close()
        conn.close()
        return jsonify({"error": "Email already registered"}), 400

    cursor.execute(
        "INSERT INTO users (name, email, password, role) VALUES (%s, %s, %s, %s)",
        (name, email, password, role)
    )
    conn.commit()
    user_id = cursor.lastrowid
    cursor.close()
    conn.close()

    response = {
        "message": "Signup successful",
        "user_id": user_id,
        "name": name,
        "email": email,
        "role": role
    }

    # ✅ Don’t send all farmers in signup — prevents quota error
    return jsonify(response), 201


# ---------------- Login ----------------
@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({"error": "Email and password required"}), 400

    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)

    cursor.execute(
        "SELECT * FROM users WHERE email=%s AND password=%s",
        (email, password)
    )
    user = cursor.fetchone()
    cursor.close()
    conn.close()

    if not user:
        return jsonify({"error": "Invalid credentials"}), 401

    response = {
        "user_id": user['id'],
        "name": user['name'],
        "email": user['email'],
        "role": user['role']
    }

    # ✅ Don’t send all farmers here either
    return jsonify(response), 200


# ---------------- Get All Farmers ----------------
@app.route('/farmers', methods=['GET'])
def get_farmers():
    farmers = fetch_all_farmers()
    return jsonify(farmers), 200


# ---------------- Crop Yield Prediction ----------------
@app.route("/predict", methods=['POST'])
def predict():
    data = request.get_json()
    try:
        Year = int(data['Year'])
        average_rain_fall_mm_per_year = float(data['average_rain_fall_mm_per_year'])
        pesticides_tonnes = float(data['pesticides_tonnes'])
        avg_temp = float(data['avg_temp'])
        Area = str(data['Area'])
        Item = str(data['Item'])
        farmer_id = int(data['farmer_id'])

        if dtr is None or preprocessor is None:
            return jsonify({"error": "Models not loaded"}), 500

        features = np.array([[Year, average_rain_fall_mm_per_year, pesticides_tonnes, avg_temp, Area, Item]], dtype=object)
        transformed_features = preprocessor.transform(features)
        prediction = dtr.predict(transformed_features).reshape(1, -1)[0][0]

        conn = get_db_connection()
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO predictions (farmer_id, Year, Area, Item,
                                     average_rain_fall_mm_per_year, pesticides_tonnes, avg_temp, prediction, created_at)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
        """, (farmer_id, Year, Area, Item, average_rain_fall_mm_per_year,
              pesticides_tonnes, avg_temp, prediction, datetime.now()))
        conn.commit()
        cursor.close()
        conn.close()

        return jsonify({
            "prediction": float(prediction),
            "status": "success",
            "input_data": data
        }), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 400


# ---------------- Root ----------------
@app.route('/')
def index():
    return jsonify({
        "message": "Farmer Management System Backend API",
        "status": "running"
    })


if __name__ == "__main__":
    print("📦 Current working directory:", os.getcwd())
    print("🚀 Starting Farmer Management System Backend...")
    app.run(debug=True, host='0.0.0.0', port=5000)
