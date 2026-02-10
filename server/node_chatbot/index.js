function parseFarmerQuery(message) {
  const msg = message.toLowerCase().trim();
  let query = "";

  // 🎯 Detect intent
  const intentShow = /(show|list|get|display|who|which)/.test(msg);
  const intentCount = /(count|how many|number)/.test(msg);
  const intentPrediction = /(predict|prediction|forecast)/.test(msg);

  // 🧩 Detect entities
  const cropMatches = msg.match(/\b(rice|wheat|maize|barley|sugarcane|cotton|vegetable|tomato|onion|pulses)\b/gi);
  const stateMatch = msg.match(/\b(bihar|punjab|gujarat|maharashtra|up|uttar pradesh|mp|madhya pradesh)\b/i);
  const farmerIdMatch = msg.match(/\b(id|farmer id)\s*(\d+)\b/i);

  // seasons
  const seasonMatch = msg.match(/\b(rabi|kharif|zaid)\b/i);

  // quick catch: show/list all farmers
  const showFarmersMatch = /\b(all\s+farmers|show\s+all\s+farmers|show\s+farmers|list\s+farmers)\b/.test(msg);

  // 🌾 Case 1: Crop-based queries (with or without multiple crops)
  if (showFarmersMatch) {
    // user asked to list farmers
    query = `SELECT id, name, email, role FROM farmers;`;
  } else if (cropMatches && !intentPrediction) {
    const crops = [...new Set(cropMatches.map(c => c.toLowerCase()))];
    const inList = crops.map(c => `'${c}'`).join(', ');
    const isAnd = /\band\b|\&/.test(msg) && crops.length > 1;

    if (intentCount) {
      // count farmers by crops
      if (isAnd && crops.length > 1) {
        query = `
          SELECT COUNT(*) AS total_farmers FROM (
            SELECT fc.farmer_id
            FROM farmer_crops fc
            WHERE LOWER(fc.crop_name) IN (${inList})
            GROUP BY fc.farmer_id
            HAVING COUNT(DISTINCT LOWER(fc.crop_name)) >= ${crops.length}
          ) t;
        `;
      } else {
        query = `
          SELECT COUNT(DISTINCT farmer_id) AS total_farmers
          FROM farmer_crops
          WHERE LOWER(crop_name) IN (${inList});
        `;
      }
    } else {
      // list farmers by crops
      if (isAnd && crops.length > 1) {
        // Aggregate crops and locations, group by farmer columns to satisfy ONLY_FULL_GROUP_BY
        query = `
          SELECT f.id, f.name, f.email, GROUP_CONCAT(DISTINCT fc.crop_name) AS crops, GROUP_CONCAT(DISTINCT fc.location) AS locations
          FROM farmers f
          JOIN farmer_crops fc ON f.id = fc.farmer_id
          WHERE LOWER(fc.crop_name) IN (${inList})
          GROUP BY f.id, f.name, f.email
          HAVING COUNT(DISTINCT LOWER(fc.crop_name)) >= ${crops.length};
        `;
      } else {
        query = `
          SELECT f.name, f.email, fc.crop_name, fc.location
          FROM farmers f
          JOIN farmer_crops fc ON f.id = fc.farmer_id
          WHERE LOWER(fc.crop_name) IN (${inList});
        `;
      }
    }
  }

  // 📍 Case 2: State-based queries (like "farmers in Punjab" or "crops in Bihar")
  else if (stateMatch) {
    const state = stateMatch[1].toLowerCase();

    if (msg.includes("crop")) {
      // show crops grown in that state
      query = `
        SELECT DISTINCT fc.crop_name
        FROM farmers f
        JOIN farmer_crops fc ON f.id = fc.farmer_id
        WHERE LOWER(fc.location) = '${state}';
      `;
    } else {
      // show farmers in that state
      query = `
        SELECT f.name, f.email, fc.crop_name, fc.location
        FROM farmers f
        JOIN farmer_crops fc ON f.id = fc.farmer_id
        WHERE LOWER(fc.location) = '${state}';
      `;
    }
  }

  // 🗓 Case: crops in a season (e.g., "crop in rabi season")
  else if (seasonMatch) {
    const season = seasonMatch[1].toLowerCase();
    if (msg.includes('crop') || msg.includes('crops') || msg.includes('which crops')) {
      query = `
        SELECT DISTINCT crop_name
        FROM farmer_crops
        WHERE LOWER(season) = '${season}';
      `;
    } else if (msg.includes('farmers') || msg.includes('who grow') || msg.includes('grow')) {
      // list farmers who grow crops in this season
      query = `
        SELECT f.id, f.name, f.email, GROUP_CONCAT(DISTINCT fc.crop_name) AS crops, GROUP_CONCAT(DISTINCT fc.location) AS locations
        FROM farmers f
        JOIN farmer_crops fc ON f.id = fc.farmer_id
        WHERE LOWER(fc.season) = '${season}'
        GROUP BY f.id, f.name, f.email;
      `;
    }
  }

  // 🌤 Case 3: Prediction queries
  else if (intentPrediction) {
    if (farmerIdMatch) {
      query = `
        SELECT p.crop_name, p.predicted_yield, p.prediction_date
        FROM predictions p
        WHERE p.farmer_id = ${farmerIdMatch[2]};
      `;
    } else if (cropMatches && cropMatches.length === 1) {
      query = `
        SELECT p.farmer_id, p.predicted_yield, p.prediction_date
        FROM predictions p
        WHERE LOWER(p.crop_name) = '${cropMatches[0].toLowerCase()}';
      `;
    } else {
      query = `SELECT * FROM predictions;`;
    }
  }

  // 📊 Case 4: Count all farmers or crops
  else if (intentCount && msg.includes("farmer")) {
    query = `SELECT COUNT(*) AS total_farmers FROM farmers;`;
  } else if (intentCount && msg.includes("crop")) {
    query = `SELECT COUNT(DISTINCT crop_name) AS total_crops FROM farmer_crops;`;
  }

  // 🧑‍🌾 Case 5: Farmer by ID
  else if (farmerIdMatch) {
    query = `
      SELECT f.name, f.email, fc.crop_name, fc.location
      FROM farmers f
      JOIN farmer_crops fc ON f.id = fc.farmer_id
      WHERE f.id = ${farmerIdMatch[2]};
    `;
  }

  // ❌ Default: no match
  else {
    query = "NO_MATCH";
  }

  return query;
}

// ----------------- Small Express wrapper -----------------
// Exposes POST /nlquery { query } -> runs the generated SQL and returns results
// and POST /debug { query } -> returns the generated SQL without executing
const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')
const mysql = require('mysql2/promise')
require('dotenv').config()

const app = express()
app.use(cors())
app.use(bodyParser.json())

const PORT = process.env.PORT || 4000

async function getPool() {
  const pool = await mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    database: process.env.DB_NAME || 'farmer_management',
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 3306,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
  })
  return pool
}

app.post('/nlquery', async (req, res) => {
  const text = (req.body && req.body.query) ? String(req.body.query) : ''
  if (!text) return res.status(400).json({ success: false, error: 'No query provided' })

  try {
    const sql = parseFarmerQuery(text)
    if (!sql || sql === 'NO_MATCH') {
      return res.json({ success: false, error: 'NO_MATCH', parsed: sql })
    }

    const pool = await getPool()
    // run the SQL and return rows
    const [rows] = await pool.query(sql)
    await pool.end()
    return res.json({ success: true, sql: sql.trim(), results: rows })
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message })
  }
})

app.post('/debug', async (req, res) => {
  const text = (req.body && req.body.query) ? String(req.body.query) : ''
  if (!text) return res.status(400).json({ success: false, error: 'No query provided' })
  try {
    const sql = parseFarmerQuery(text)
    return res.json({ success: true, parsed: sql })
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message })
  }
})

app.listen(PORT, () => {
  console.log(`Node chatbot listening on port ${PORT}`)
})
