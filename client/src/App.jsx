import { Routes, Route, Link, Navigate, useNavigate } from 'react-router-dom'
//import { useEffect, useState } from 'react'
import './App.css'
import { useState, useEffect } from "react";
import "./index.css";


// ---------------- Avatar ----------------
function Avatar({ name = '', role = 'farmer' }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      background: role === 'official'
        ? 'linear-gradient(135deg, #d1fae5 20%, #10b981 90%)'
        : 'linear-gradient(135deg, #a7f3d0 60%, #047857 100%)',
      borderRadius: '50%', height: 44, width: 44,
      marginRight: 12, boxShadow: '0 6px 18px rgba(16,185,129,.18)'
    }}>
      <span style={{
        fontSize: 21, fontWeight: 600,
        color: '#043829'
      }}>
        {name
          ? name.charAt(0).toUpperCase()
          : role === 'official' ? 'G' : 'F'}
      </span>
    </span>
  )
}

// ---------------- Modal Component ----------------
function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000,
      backdropFilter: 'blur(5px)'
    }} onClick={onClose}>
      <div style={{
        background: 'linear-gradient(135deg, rgba(8, 12, 10, 0.95), rgba(16, 24, 16, 0.98))',
        borderRadius: '20px',
        padding: '2rem',
        minWidth: '400px',
        maxWidth: '600px',
        border: '2px solid rgba(46, 204, 113, 0.3)',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.6), 0 8px 16px rgba(46, 204, 113, 0.2)'
      }} onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h2 style={{ color: '#2ECC71', margin: 0, fontSize: '1.8rem', fontWeight: '700' }}>{title}</h2>
          <button onClick={onClose} style={{
            background: 'none',
            border: 'none',
            color: '#ff6b6b',
            fontSize: '1.5rem',
            cursor: 'pointer',
            width: 'auto',
            padding: '0.5rem',
            borderRadius: '50%'
          }}>×</button>
        </div>
        {children}
      </div>
    </div>
  )
}

// ---------------- Home ----------------
function Home() {
  return (
    <section className="home padded centered fade-in">
      <Avatar role="farmer" name="F" />
      <h1 style={{
        marginBottom: '0.5rem',
        background: 'linear-gradient(90deg, var(--green-400), var(--green-700))',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
      }}>
        Farmer Management System
      </h1>
      <div className="card shadow-lg" style={{ padding: '1.5rem', marginBottom: '0.5rem', minWidth: 320, maxWidth: 400 }}>
        <p style={{ fontSize: 17, fontWeight: 500, marginBottom: '1.2rem' }}>
          Welcome! Start by logging in or creating a new account.
        </p>
        <div style={{ display: 'flex', gap: '1.1rem', justifyContent: 'center' }}>
          <Link to="/login"><button>Login</button></Link>
          <Link to="/signup"><button>Signup</button></Link>
        </div>
      </div>
    </section>
  )
}

// ---------------- Role Selector ----------------
function RoleSelector({ value, onChange }) {
  const optionStyle = (active) => ({
    padding: '0.5rem 1rem',
    borderRadius: '16px',
    cursor: 'pointer',
    fontWeight: 700,
    border: '2px solid rgba(46, 204, 113, 0.4)',
    background: active ? 'linear-gradient(160deg, #2ECC71, #149174)' : 'rgba(8, 12, 10, 0.9)',
    color: active ? '#FFFFFF' : '#A8B5A0',
    boxShadow: active ? '0 4px 20px rgba(46, 204, 113, 0.3)' : 'none',
    height: '3.5rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1
  })

  return (
    <div className="role-selector" style={{
      display: 'flex', gap: '0.5rem', justifyContent: 'center',
      borderRadius: '16px', background: 'rgba(8, 12, 10, 0.9)', border: '2px solid rgba(46, 204, 113, 0.4)', margin: '0.5rem 0',
      padding: '0.5rem', height: '3.5rem'
    }}>
      <label style={optionStyle(value === 'farmer')}>
        <input type="radio" name="role" value="farmer" checked={value === 'farmer'} onChange={onChange} style={{ display: 'none' }} />
        Farmer
      </label>
      <label style={optionStyle(value === 'official')}>
        <input type="radio" name="role" value="official" checked={value === 'official'} onChange={onChange} style={{ display: 'none' }} />
        Govt Official
      </label>
    </div>
  )
}

// ---------------- Login ----------------
function Login() {
  const navigate = useNavigate()
  const [role, setRole] = useState('farmer')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('http://localhost:5000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      })
      if (res.ok) {
  const userData = {
    user_id: result.user_id,
    name: result.name,
    email: result.email,
    role: result.role,
  };

  localStorage.setItem('fms_user', JSON.stringify(userData));
  localStorage.setItem('fms_token', result.access_token || 'dummy_token');

  if (result.role === 'official') {
    navigate('/official-dashboard');
  } else {
    navigate('/dashboard');
  }
}

    } catch (err) {
      console.error('Login error:', err)
      alert('Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fade-in padded centered" style={{ minHeight: '100vh' }}>
      <h1 className="gradient-text">Login</h1>
      <div className="card shadow-lg">
        <RoleSelector value={role} onChange={e => setRole(e.target.value)} />
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.85rem', maxWidth: 360, margin: '1rem auto' }}>
          <input type="email" autoFocus placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} required />
          <button type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <p style={{ marginTop: '1.1rem', fontSize: 13, color: '#A8B5A0' }}>
          Don't have an account? <Link to="/signup" style={{ color: '#2ECC71', textDecoration: 'none' }}>Signup</Link>
        </p>
      </div>
    </div>
  )
}

// ---------------- Signup ----------------
function Signup() {
  const navigate = useNavigate()
  const [role, setRole] = useState('farmer')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch('http://localhost:5000/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role })
      })

      const result = await res.json()

      if (res.ok) {
        // ✅ Only store small, essential info to prevent quota error
        const userData = {
          id: result.id,
          name: result.name,
          email: result.email,
          role: result.role
        }

        localStorage.setItem('fms_user', JSON.stringify(userData))
        if (result.access_token) {
          localStorage.setItem('fms_token', result.access_token)
        }

        // ✅ Redirect based on role
        if (role === 'farmer') {
          navigate('/farmer-dashboard')
        } else if (role === 'official') {
          navigate('/official-dashboard')
        } else {
          navigate('/dashboard')
        }

      } else {
        alert(result.error || 'Signup failed. Try again.')
      }
    } catch (err) {
      console.error('Signup error:', err)
      alert('Signup failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fade-in padded centered" style={{ minHeight: '100vh' }}>
      <h1 className="gradient-text">Signup</h1>
      <div className="card shadow-lg">
        <RoleSelector value={role} onChange={e => setRole(e.target.value)} />
        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '0.85rem', maxWidth: 360, margin: '1rem auto' }}>
          <input
            type="text"
            placeholder="Full name"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          <button type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Create Account'}
          </button>
        </form>
        <p style={{ marginTop: '1.1rem', fontSize: 13, color: '#A8B5A0' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: '#2ECC71', textDecoration: 'none' }}>
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}

// ---------------- RoleBadge ----------------
function RoleBadge({ role }) {
  const label = role === 'official' ? 'Govt Official' : 'Farmer'
  return (
    <span style={{
      padding: '0.25rem 0.75rem',
      borderRadius: 9999,
      fontWeight: 700,
      fontSize: 14,
      background: 'linear-gradient(180deg, var(--green-400), var(--green-600))',
      color: '#FFFFFF',
      border: '1px solid rgba(0,0,0,0.08)',
      boxShadow: '0 2px 8px rgba(16,185,129,0.11)'
    }}>{label}</span>
  )
}

// ---------------- Section ----------------
function Section({ title, children }) {
  return (
    <div style={{
      padding: '1.8rem 1.2rem',
      borderRadius: 20,
      background: 'rgba(46, 204, 113, 0.1)',
      boxShadow: '0 2px 12px rgba(46, 204, 113, 0.2), 0 1px 4px rgba(0,0,0,0.1)',
      marginBottom: '1.25rem',
      minHeight: 220,
      border: '1px solid rgba(46, 204, 113, 0.3)'
    }}>
      <strong style={{
        display: 'block', marginBottom: '0.9rem',
        fontWeight: 700, fontSize: 20,
        color: '#FFFFFF',
        borderBottom: '2px solid rgba(46, 204, 113, 0.5)'
      }}>{title}</strong>
      {children}
    </div>
  )
}

// ---------------- Dashboard ----------------
function Dashboard() {
  const navigate = useNavigate()
  const stored = localStorage.getItem('fms_user')
  const [darkMode, setDarkMode] = useState(true) // Default: dark mode
  const [active, setActive] = useState('profile')
  const [predictionResult, setPredictionResult] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [showAddCropModal, setShowAddCropModal] = useState(false)
  const [showExpenseModal, setShowExpenseModal] = useState(false)
  const [showSchemesModal, setShowSchemesModal] = useState(false)
  const [farmersData, setFarmersData] = useState([]);

  // 🌱 Crops state (loaded from localStorage if available)
const [crops, setCrops] = useState(() => {
  const savedCrops = localStorage.getItem('fms_crops');
  return savedCrops ? JSON.parse(savedCrops) : [];
});

  const [expenses, setExpenses] = useState(() => {
  const storedExpenses = localStorage.getItem('fms_expenses');
  return storedExpenses ? JSON.parse(storedExpenses) : [];
});

  if (!stored) {
    return <Navigate to="/login" replace />
  }

  const userData = JSON.parse(stored)
  const user = userData.user || userData

  function logout() {
    localStorage.removeItem('fms_user')
    localStorage.removeItem('fms_token')
    navigate('/')
  }

  useEffect(() => {
    document.body.style.backgroundColor = darkMode ? '#000' : '#fff'
    document.body.style.color = darkMode ? '#fff' : '#000'
  }, [darkMode])

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.add('dashboard-page')
    }
    return () => {
      if (typeof document !== 'undefined') {
        document.documentElement.classList.remove('dashboard-page')
      }
    }
  }, [])

  useEffect(() => {
    if (user?.role === 'official') {
      setActive('farmers')
    }
  }, [user?.role])
useEffect(() => {
  if (user?.role === "official") {
    const allFarmers = JSON.parse(localStorage.getItem("fms_allFarmers")) || [];
    const farmersWithCrops = allFarmers.filter(f => f.crops && f.crops.length > 0);
    setFarmersData(farmersWithCrops);
  }
}, [user?.role]);

  
 const handleAddCrop = (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const cropName = formData.get('cropName');
  const cropStage = formData.get('cropStage');

  const newCrop = {
    id: Date.now(),
    name: cropName,
    stage: cropStage,
  };

  // 🌱 1. Update the farmer’s own crops (local state)
  const updatedCrops = [...crops, newCrop];
  setCrops(updatedCrops);
  localStorage.setItem('fms_crops', JSON.stringify(updatedCrops));

  // 👩‍🌾 2. Update global list of farmers and their crops
  const currentUser = JSON.parse(localStorage.getItem('fms_user'))?.user;
  let allFarmers = JSON.parse(localStorage.getItem('fms_allFarmers')) || [];

  // Find this farmer’s entry
  const existingIndex = allFarmers.findIndex(f => f.id === currentUser.id);

  if (existingIndex >= 0) {
    // Update existing farmer’s crops
    allFarmers[existingIndex] = {
      ...allFarmers[existingIndex],
      name: currentUser.name,
      email: currentUser.email,
      crops: updatedCrops,
    };
  } else {
    // Add new farmer record
    allFarmers.push({
      id: currentUser.id,
      name: currentUser.name,
      email: currentUser.email,
      crops: updatedCrops,
    });
  }

  // Save updated data
  localStorage.setItem('fms_allFarmers', JSON.stringify(allFarmers));

  setShowAddCropModal(false);
  alert(`✅ Successfully added ${cropName} to your crops!`);
};


  const handleAddExpense = (e) => {
  e.preventDefault();
  const formData = new FormData(e.target);
  const expenseType = formData.get('expenseType');
  const amount = parseFloat(formData.get('amount'));
  const category = formData.get('category'); // income or expense
  const emoji = formData.get('emoji') || (category === 'income' ? '💰' : '💸');

  const newExpense = {
    id: Date.now(),
    type: `${emoji} ${expenseType}`,
    amount: category === 'expense' ? -Math.abs(amount) : Math.abs(amount),
    category,
  };

  const updatedExpenses = [...expenses, newExpense];
  setExpenses(updatedExpenses);
  localStorage.setItem('fms_expenses', JSON.stringify(updatedExpenses));

  setShowExpenseModal(false);
  alert(`✅ ${expenseType} added successfully!`);
};


  return (
    <div
      className="dashboard fade-in"
      style={{
        minHeight: '100vh',
        backgroundColor: darkMode ? '#000' : '#fff',
        color: darkMode ? '#fff' : '#000',
        transition: 'all 0.3s ease',
      }}
    >
      <div className="topbar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Avatar name={user?.name?.[0] || user?.email?.[0] || 'F'} role={user?.role || 'farmer'} />
          <h1 style={{ margin: 0, fontSize: '2.2em' }}>
            {user?.role === 'official' ? 'Government Official Dashboard' : 'Farmer Dashboard'}
          </h1>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
          {/* 🌓 Dark/Light Toggle Button */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            style={{
              background: darkMode ? '#333' : '#ddd',
              color: darkMode ? '#fff' : '#000',
              border: 'none',
              padding: '0.5em 1em',
              borderRadius: '8px',
              cursor: 'pointer',
              fontWeight: 600,
              transition: 'all 0.3s ease',
            }}
          >
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>

          <RoleBadge role={user?.role || 'farmer'} />

          <button
            style={{
              width: 'auto',
              padding: '0.5em 1.2em',
              background: 'linear-gradient(90deg, var(--green-200), var(--green-500))',
              color: '#FFFFFF',
              fontWeight: 700,
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer'
            }}
            onClick={logout}
          >
            Logout
          </button>
        </div>
      </div>
      
      {/* Navigation - Different for officials vs farmers */}
      <nav className="horizontal-nav">
        <span style={{ fontWeight: 700, color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: 8 }}>
          <Avatar name={user?.name?.[0] || user?.email?.[0] || 'F'} role={user?.role || 'farmer'} />
          {user?.name || user?.email || 'User'}
        </span>
        
        {/* Show different navigation based on user role */}
        {user?.role === 'official' ? (
          // Government Official Navigation - Only 3 sections
          [
            ['farmers', 'Farmers'],
            ['predictions', 'Predictions'], 
            ['current-crops', 'Current Crops']
          ].map(([key, txt]) => (
            <div key={key} className={`nav-item${active === key ? ' active' : ''}`}
              style={{
                fontWeight: active === key ? 800 : 600,
                background: active === key ? 'linear-gradient(90deg, var(--green-400), var(--green-200))' : 'none',
                borderRadius: '50px',
                boxShadow: active === key ? '0 2px 8px rgba(16,185,129,0.08)' : 'none'
              }}>
              <a href="#" onClick={e => { e.preventDefault(); setActive(key) }}
                style={{
                  padding: '.6em 1.1em',
                  color: '#FFFFFF',
                  transition: 'background 150ms, color 120ms',
                  display: 'block'
                }}>
                {txt}
              </a>
            </div>
          ))
        ) : (
          // Farmer Navigation - All original sections
          [
            ['profile', 'Profile'], ['crops', 'Crops'], ['resources', 'Resources'],
            ['analytics', 'Analytics'], ['weather', 'Weather & Market'],
            ['financial', 'Financial'], ['reminders', 'Reminders'],
            ['knowledge', 'Knowledge'], ['predictions', 'Predictions']
          ].map(([key, txt]) => (
            <div key={key} className={`nav-item${active === key ? ' active' : ''}`}
              style={{
                fontWeight: active === key ? 800 : 600,
                background: active === key ? 'linear-gradient(90deg, var(--green-400), var(--green-200))' : 'none',
                borderRadius: '50px',
                boxShadow: active === key ? '0 2px 8px rgba(16,185,129,0.08)' : 'none'
              }}>
              <a href="#" onClick={e => { e.preventDefault(); setActive(key) }}
                style={{
                  padding: '.6em 1.1em',
                  color: '#FFFFFF',
                  transition: 'background 150ms, color 120ms',
                  display: 'block'
                }}>
                {txt}
              </a>
            </div>
          ))
        )}
      </nav>
      
      <main className="main">
        {/* GOVERNMENT OFFICIAL SECTIONS */}
        {user?.role === 'official' && (
          <>
            {/* Farmers Section */}
            {active === 'farmers' && (
              <div style={{ padding: '2rem' }}>
                <Section title="Registered Farmers">
                  <div style={{ display: 'grid', gap: '1rem' }}>
                    {userData.farmers && userData.farmers.length > 0 ? (
                      userData.farmers.map(farmer => (
                        <div key={farmer.id} style={{ 
                          padding: '1rem', 
                          background: 'rgba(46, 204, 113, 0.1)', 
                          borderRadius: '8px',
                          border: '1px solid rgba(46, 204, 113, 0.3)'
                        }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <Avatar name={farmer.name?.[0] || 'F'} role="farmer" />
                            <div>
                              <div style={{ fontWeight: 'bold', color: '#FFFFFF' }}>{farmer.name}</div>
                              <div style={{ color: '#A8B5A0' }}>Email: {farmer.email}</div>
                              <div style={{ color: '#A8B5A0' }}>ID: {farmer.id}</div>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div style={{ color: '#A8B5A0', textAlign: 'center', padding: '2rem' }}>
                        No farmers registered yet.
                      </div>
                    )}
                  </div>
                </Section>
              </div>
            )}

            {/* Predictions Section */}
            {active === 'predictions' && (
              <div style={{ padding: '2rem' }}>
                <Section title="All Predictions Made">
                  <div style={{ display: 'grid', gap: '1rem', maxHeight: '400px', overflowY: 'auto' }}>
                    {userData.predictions && userData.predictions.length > 0 ? (
                      userData.predictions.map(prediction => (
                        <div key={prediction.id} style={{ 
                          padding: '1rem', 
                          background: 'rgba(46, 204, 113, 0.1)', 
                          borderRadius: '8px',
                          border: '1px solid rgba(46, 204, 113, 0.3)'
                        }}>
                          <div style={{ display: 'grid', gap: '0.5rem' }}>
                            <div style={{ fontWeight: 'bold', color: '#2ECC71' }}>
                              Farmer: {prediction.farmer_name}
                            </div>
                            <div style={{ color: '#FFFFFF' }}>
                              Crop: {prediction.Item} | Area: {prediction.Area}
                            </div>
                            <div style={{ color: '#A8B5A0', fontSize: '0.9rem' }}>
                              Year: {prediction.Year} | Rainfall: {prediction.average_rain_fall_mm_per_year}mm | 
                              Temp: {prediction.avg_temp}°C | Pesticides: {prediction.pesticides_tonnes}t
                            </div>
                            <div style={{ color: '#4ade80', fontWeight: 'bold' }}>
                              Predicted Yield: {parseFloat(prediction.prediction).toFixed(2)} tons/hectare
                            </div>
                            <div style={{ color: '#A8B5A0', fontSize: '0.8rem' }}>
                              Date: {new Date(prediction.created_at).toLocaleDateString()}
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <div style={{ color: '#A8B5A0', textAlign: 'center', padding: '2rem' }}>
                        No predictions made yet.
                      </div>
                    )}
                  </div>
                </Section>
              </div>
            )}

  {active === 'current-crops' && (
  <div style={{ padding: '2rem' }}>
    <Section title="All Current Crops">
      <div style={{ display: 'grid', gap: '1rem' }}>
        {farmersData.length === 0 ? (
          <div style={{ color: '#A8B5A0', textAlign: 'center' }}>
            No crop data available yet.
          </div>
        ) : (
          farmersData.flatMap(farmer =>
            (farmer.crops || []).map((crop, index) => (
              <div
                key={`${farmer.id}-${index}`}
                style={{
                  padding: '1rem',
                  background: 'rgba(46, 204, 113, 0.1)',
                  borderRadius: '8px',
                  border: '1px solid rgba(46, 204, 113, 0.3)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <Avatar name={farmer.name?.[0] || 'F'} role="farmer" />
                  <div>
                    <div style={{ fontWeight: 'bold', color: '#FFFFFF' }}>{farmer.name}</div>
                   <div style={{ color: '#2ECC71' }}>Crop: {crop.crop}</div>

                    <div style={{ color: '#A8B5A0' }}>Stage: {crop.stage}</div>
                  </div>
                </div>
              </div>
            ))
          )
        )}
      </div>
    </Section>
  </div>
)}


  </>
)}  {/* ✅ Properly closed the
        {/* FARMER SECTIONS - All original functionality remains exactly the same */}
        {user?.role !== 'official' && (
          <>
            {active === 'profile' && (
              <div id="profile" className="grid cols-3">
                <Section title="Profile">
                  <div style={{ display: 'grid', gap: '0.4rem', marginTop: '0.4rem' }}>
                    <div>Name: {user?.name || 'Farmer'}</div>
                    <div>Contact: {user?.email}</div>
                    <div>Role: <RoleBadge role={user?.role || 'farmer'} /></div>
                    <div>Location: <span style={{ color: '#FFFFFF' }}>Set farm location</span></div>
                    <div>Farm Size/Type: 5 acres, crops</div>
                    <div>Experience/Certifications: <span style={{ color: '#FFFFFF' }}>Add details</span></div>
                    <div>Bank Details: <span style={{ color: '#FFFFFF' }}>Add for subsidies</span></div>
                  </div>
                </Section>
                <Section title="Quick Actions">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
                    <button onClick={() => setShowAddCropModal(true)}>Add Crop</button>
                    <button onClick={() => setShowExpenseModal(true)}>Record Expense</button>
                    <button onClick={() => setShowSchemesModal(true)}>Check Schemes</button>
                  </div>
                </Section>
                <Section title="Summary">
                  <p>At-a-glance stats for your farm.</p>
                  <div style={{ marginTop: '1rem' }}>
                    <div>🌾 Total Crops: {crops.length}</div>
                    <div>💰 Monthly Revenue: ₹{expenses.filter(e => e.category === 'income').reduce((sum, e) => sum + e.amount, 0).toLocaleString()}</div>
                    <div>📊 This Month: +15% growth</div>
                    <div>🌡️ Avg Temperature: 28°C</div>
                    <div>💧 Water Usage: 850L/day</div>
                  </div>
                </Section>
              </div>
            )}
            
            {active === 'crops' && (
              <div id="crops" className="grid cols-3">
                <Section title="Current Crops">
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    {crops.map(crop => (
                      <div key={crop.id}>{crop.name} - {crop.stage}</div>
                    ))}
                  </div>
                </Section>
                <Section title="Crop Calendar">
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <div><strong>This Week:</strong></div>
                    <div>• Wheat irrigation scheduled</div>
                    <div>• Corn fertilizer application</div>
                    <div><strong>Next Week:</strong></div>
                    <div>• Potato harvest begins</div>
                    <div>• Tomato transplanting</div>
                  </div>
                </Section>
                <Section title="Livestock">
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <div>🐄 10 Cows - Healthy</div>
                    <div>🐃 5 Buffalos - Milking</div>
                    <div>🐔 50 Chickens - Laying</div>
                    <div style={{ color: '#ff6b6b' }}>⚠️ Vaccination due: 3 cows</div>
                  </div>
                </Section>
              </div>
            )}
            
            {active === 'resources' && (
              <div id="resources" className="grid cols-3">
                <Section title="Inventory">
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <div>🌱 Seeds: 85% stocked</div>
                    <div>💊 Fertilizer: 60% remaining</div>
                    <div>🚿 Pesticides: Low stock</div>
                    <div>⛽ Fuel: 120L available</div>
                  </div>
                </Section>
                <Section title="Machinery">
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <div>🚜 Tractor: Operational</div>
                    <div>💨 Water Pump: Good condition</div>
                    <div>🌾 Harvester: Needs service</div>
                    <div style={{ color: '#ff6b6b' }}>⚠️ Sprayer: Maintenance due</div>
                  </div>
                </Section>
                <Section title="Irrigation System">
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <div>💧 Water Level: 75%</div>
                    <div>⏰ Next Schedule: 6:00 PM</div>
                    <div>📊 Daily Usage: 850L</div>
                    <div>🌡️ Soil Moisture: Optimal</div>
                  </div>
                </Section>
              </div>
            )}
            
            {active === 'analytics' && (
              <div id="analytics" className="grid cols-3">
                <Section title="Yield Reports">
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <div>📈 This Season: +22% increase</div>
                    <div>🌾 Wheat: 4.2 tons/hectare</div>
                    <div>🌽 Corn: 8.1 tons/hectare</div>
                    <div>📊 Best performing: Wheat</div>
                  </div>
                </Section>
                <Section title="Weather Impact">
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <div>🌧️ Rainfall: 25% above average</div>
                    <div>☀️ Sunny days: 180 this year</div>
                    <div>🌡️ Temperature: Ideal range</div>
                    <div>💧 Impact: Positive for crops</div>
                  </div>
                </Section>
                <Section title="Financial Analysis">
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <div>💰 Revenue: ₹{expenses.filter(e => e.category === 'income').reduce((sum, e) => sum + e.amount, 0).toLocaleString()}</div>
                    <div>💸 Expenses: ₹{Math.abs(expenses.filter(e => e.category === 'expense').reduce((sum, e) => sum + e.amount, 0)).toLocaleString()}</div>
                    <div>📈 Profit: ₹{expenses.reduce((sum, e) => sum + e.amount, 0).toLocaleString()}</div>
                    <div>📊 Margin: 40.7%</div>
                  </div>
                </Section>
              </div>
            )}
            
            {active === 'weather' && (
              <div id="weather" className="grid cols-3">
                <Section title="Current Weather">
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <div>🌤️ Partly Cloudy</div>
                    <div>🌡️ Temperature: 24°C</div>
                    <div>💧 Humidity: 65%</div>
                    <div>💨 Wind: 12 km/h NE</div>
                  </div>
                </Section>
                <Section title="7-Day Forecast">
                  <div style={{ display: 'grid', gap: '0.3rem', fontSize: '0.9rem' }}>
                    <div>Mon: ☀️ 28°C - Sunny</div>
                    <div>Tue: 🌧️ 22°C - Light rain</div>
                    <div>Wed: ⛅ 26°C - Cloudy</div>
                    <div>Thu: ☀️ 30°C - Hot</div>
                    <div>Fri: 🌦️ 24°C - Showers</div>
                    <div>Sat: ☀️ 27°C - Clear</div>
                    <div>Sun: ⛅ 25°C - Partly cloudy</div>
                  </div>
                </Section>
                <Section title="Market Prices">
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <div>🌾 Wheat: ₹2,150/quintal ↗️</div>
                    <div>🌽 Corn: ₹1,850/quintal ↘️</div>
                    <div>🥔 Potato: ₹1,200/quintal ↗️</div>
                    <div>🍅 Tomato: ₹3,500/quintal ↗️</div>
                  </div>
                </Section>
              </div>
            )}
            
            {active === 'financial' && (
              <div id="financial" className="grid cols-3">
                <Section title="Loans & Subsidies">
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <div>🏦 Kisan Credit: ₹2,50,000</div>
                    <div>💳 Available limit: ₹1,80,000</div>
                    <div>🎯 Subsidy pending: ₹35,000</div>
                    <div style={{ color: '#4ade80' }}>✅ PM-KISAN: Eligible</div>
                  </div>
                </Section>
                <Section title="Recent Transactions">
                  <div style={{ display: 'grid', gap: '0.3rem', fontSize: '0.9rem' }}>
                    {expenses.slice(0, 5).map(expense => (
                      <div key={expense.id}>
                        {expense.type}: {expense.amount > 0 ? '+' : ''}₹{Math.abs(expense.amount).toLocaleString()}
                      </div>
                    ))}
                  </div>
                </Section>
                <Section title="Profit Calculator">
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <div>📊 This month: ₹{expenses.reduce((sum, e) => sum + e.amount, 0).toLocaleString()}</div>
                    <div>📈 Quarterly: ₹1,85,000</div>
                    <div>📅 Annual projection: ₹7,20,000</div>
                    <div style={{ color: '#4ade80' }}>📈 Growth rate: +18%</div>
                  </div>
                </Section>
              </div>
            )}
            
            {active === 'reminders' && (
              <div id="reminders" className="grid cols-3">
                <Section title="Today's Tasks">
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <div>🚿 Irrigation: 6:00 PM</div>
                    <div>🐄 Cattle feeding: Done ✅</div>
                    <div>📊 Record expenses: Pending</div>
                    <div>🌡️ Check weather: Done ✅</div>
                  </div>
                </Section>
                <Section title="Upcoming Activities">
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <div>📅 Tomorrow: Fertilizer application</div>
                    <div>📅 Day 3: Pest inspection</div>
                    <div>📅 Day 5: Soil testing</div>
                    <div>📅 Week 2: Harvest potatoes</div>
                  </div>
                </Section>
                <Section title="Important Alerts">
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <div style={{ color: '#ff6b6b' }}>⚠️ Low pesticide stock</div>
                    <div style={{ color: '#fbbf24' }}>📋 Insurance renewal due</div>
                    <div style={{ color: '#4ade80' }}>✅ Weather looks favorable</div>
                    <div style={{ color: '#fbbf24' }}>💊 Cattle vaccination due</div>
                  </div>
                </Section>
              </div>
            )}
            
            {active === 'knowledge' && (
              <div id="knowledge" className="grid cols-2">
                <Section title="Agricultural News & Updates">
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <div>📰 New crop insurance scheme launched</div>
                    <div>🌱 Organic farming subsidies increased</div>
                    <div>💧 Water conservation techniques</div>
                    <div>🚜 Modern farming equipment loans</div>
                    <div>📈 Market price forecasts</div>
                  </div>
                </Section>
                <Section title="Community & Support">
                  <div style={{ display: 'grid', gap: '0.5rem' }}>
                    <div>👥 Farmer community chat</div>
                    <div>📞 Agricultural helpline: 1800-XXX-XXXX</div>
                    <div>🎓 Training programs available</div>
                    <div>🤝 Local farmer groups</div>
                    <div>📚 Best practices library</div>
                  </div>
                </Section>
              </div>
            )}
            
            {active === 'predictions' && (
              <div style={{ minHeight: '100vh', padding: '2rem' }}>
                <Section title="Crop Yield Prediction">
                  <div style={{ maxWidth: '800px', margin: '0 auto' }}>
                    <form onSubmit={async (e) => {
                      e.preventDefault();
                      setIsLoading(true);
                      setPredictionResult(null);
                      
                      const formData = new FormData(e.target);
                      const data = {
                        Year: parseInt(formData.get('year')),
                        average_rain_fall_mm_per_year: parseFloat(formData.get('rainfall')),
                        pesticides_tonnes: parseFloat(formData.get('pesticides')),
                        avg_temp: parseFloat(formData.get('temperature')),
                        Area: formData.get('area'),
                        Item: formData.get('crop'),
                        farmer_id: user?.farmer_id || user?.id || 1  // Include farmer_id
                      };

                      try {
                        const response = await fetch('http://localhost:5000/predict', {
                          method: 'POST',
                          headers: {
                            'Content-Type': 'application/json',
                          },
                          body: JSON.stringify(data)
                        });
                        
                        const result = await response.json();
                        if (response.ok) {
                          setPredictionResult(result);
                        } else {
                          setPredictionResult({ error: result.error || 'Prediction failed' });
                        }
                      } catch (error) {
                        console.error('Error:', error);
                        setPredictionResult({ error: 'Failed to connect to server. Please check if your backend is running.' });
                      } finally {
                        setIsLoading(false);
                      }
                    }}>
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                        <div>
                          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#FFFFFF' }}>Crop Type</label>
                          <select name="crop" required style={{
                            width: '100%',
                            padding: '0.75rem',
                            borderRadius: '8px',
                            border: '2px solid rgba(46, 204, 113, 0.3)',
                            background: 'rgba(8, 12, 10, 0.8)',
                            color: '#FFFFFF',
                            fontSize: '1rem',
                            boxSizing: 'border-box'
                          }}>
                            <option value="">Select a crop</option>
                            <option value="Wheat">Wheat</option>
                            <option value="Rice, paddy">Rice, paddy</option>
                            <option value="Maize">Maize</option>
                            <option value="Soybeans">Soybeans</option>
                            <option value="Potatoes">Potatoes</option>
                            <option value="Cassava">Cassava</option>
                            <option value="Sorghum">Sorghum</option>
                            <option value="Sweet potatoes">Sweet potatoes</option>
                            <option value="Plantains and others">Plantains and others</option>
                            <option value="Yams">Yams</option>
                          </select>
                        </div>
                        
                        <div>
                          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#FFFFFF' }}>Area</label>
                          <select name="area" required style={{
                            width: '100%',
                            padding: '0.75rem',
                            borderRadius: '8px',
                            border: '2px solid rgba(46, 204, 113, 0.3)',
                            background: 'rgba(8, 12, 10, 0.8)',
                            color: '#FFFFFF',
                            fontSize: '1rem',
                            boxSizing: 'border-box'
                          }}>
                            <option value="">Select area</option>
                            <option value="Albania">Albania</option>
                            <option value="Algeria">Algeria</option>
                            <option value="Argentina">Argentina</option>
                            <option value="Australia">Australia</option>
                            <option value="Austria">Austria</option>
                            <option value="Bangladesh">Bangladesh</option>
                            <option value="Brazil">Brazil</option>
                            <option value="Canada">Canada</option>
                            <option value="China">China</option>
                            <option value="France">France</option>
                            <option value="Germany">Germany</option>
                            <option value="India">India</option>
                            <option value="Italy">Italy</option>
                            <option value="Japan">Japan</option>
                            <option value="Mexico">Mexico</option>
                            <option value="Netherlands">Netherlands</option>
                            <option value="Pakistan">Pakistan</option>
                            <option value="Russia">Russia</option>
                            <option value="Spain">Spain</option>
                            <option value="United Kingdom">United Kingdom</option>
                            <option value="United States of America">United States of America</option>
                          </select>
                        </div>
                        
                        <div>
                          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#FFFFFF' }}>Year</label>
                          <input 
                            type="number" 
                            name="year" 
                            min="2000" 
                            max="2030" 
                            defaultValue={new Date().getFullYear()}
                            required 
                            style={{
                              width: '100%',
                              padding: '0.75rem',
                              borderRadius: '8px',
                              border: '2px solid rgba(46, 204, 113, 0.3)',
                              background: 'rgba(8, 12, 10, 0.8)',
                              color: '#FFFFFF',
                              fontSize: '1rem',
                              boxSizing: 'border-box'
                            }}
                          />
                        </div>
                        
                        <div>
                          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#FFFFFF' }}>
                            Average Rainfall (mm/year)
                          </label>
                          <input 
                            type="number" 
                            name="rainfall" 
                            step="0.1" 
                            min="0" 
                            required 
                            placeholder="e.g. 1200"
                            style={{
                              width: '100%',
                              padding: '0.75rem',
                              borderRadius: '8px',
                              border: '2px solid rgba(46, 204, 113, 0.3)',
                              background: 'rgba(8, 12, 10, 0.8)',
                              color: '#FFFFFF',
                              fontSize: '1rem',
                              boxSizing: 'border-box'
                            }}
                          />
                        </div>
                        
                        <div>
                          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#FFFFFF' }}>
                            Pesticides (tonnes)
                          </label>
                          <input 
                            type="number" 
                            name="pesticides" 
                            step="0.01" 
                            min="0" 
                            required 
                            placeholder="e.g. 1.5"
                            style={{
                              width: '100%',
                              padding: '0.75rem',
                              borderRadius: '8px',
                              border: '2px solid rgba(46, 204, 113, 0.3)',
                              background: 'rgba(8, 12, 10, 0.8)',
                              color: '#FFFFFF',
                              fontSize: '1rem',
                              boxSizing: 'border-box'
                            }}
                          />
                        </div>
                        
                        <div>
                          <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: '#FFFFFF' }}>
                            Average Temperature (°C)
                          </label>
                          <input 
                            type="number" 
                            name="temperature" 
                            step="0.1" 
                            required 
                            placeholder="e.g. 25.5"
                            style={{
                              width: '100%',
                              padding: '0.75rem',
                              borderRadius: '8px',
                              border: '2px solid rgba(46, 204, 113, 0.3)',
                              background: 'rgba(8, 12, 10, 0.8)',
                              color: '#FFFFFF',
                              fontSize: '1rem',
                              boxSizing: 'border-box'
                            }}
                          />
                        </div>
                      </div>
                      
                      <button type="submit" disabled={isLoading} style={{
                        padding: '0.8rem 1.5rem',
                        background: isLoading ? 'rgba(46, 204, 113, 0.5)' : 'linear-gradient(135deg, #2ECC71 0%, #149174 100%)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        fontWeight: 600,
                        cursor: isLoading ? 'not-allowed' : 'pointer',
                        width: '100%',
                        fontSize: '1rem',
                        transition: 'all 0.2s',
                        boxShadow: '0 4px 20px rgba(46, 204, 113, 0.3)',
                        opacity: isLoading ? 0.7 : 1
                      }}>
                        {isLoading ? 'Predicting...' : 'Predict Yield'}
                      </button>
                    </form>
                    
                    {predictionResult && (
                      <div style={{
                        marginTop: '2rem',
                        padding: '1.5rem',
                        borderRadius: '12px',
                        background: predictionResult.error ? 'rgba(220, 38, 38, 0.1)' : 'rgba(46, 204, 113, 0.1)',
                        border: `2px solid ${predictionResult.error ? 'rgba(220, 38, 38, 0.3)' : 'rgba(46, 204, 113, 0.3)'}`,
                        color: '#FFFFFF'
                      }}>
                        {predictionResult.error ? (
                          <div>
                            <h3 style={{ color: '#FCA5A5', marginBottom: '1rem' }}>❌ Error</h3>
                            <p>{predictionResult.error}</p>
                          </div>
                        ) : (
                          <div>
                            <h3 style={{ color: '#2ECC71', marginBottom: '1rem' }}>🎯 Prediction Result</h3>
                            <div style={{ display: 'grid', gap: '0.5rem' }}>
                              <div style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                                Predicted Yield: <span style={{ color: '#2ECC71' }}>{predictionResult.prediction?.toFixed(2)} tons per hectare</span>
                              </div>
                              <div style={{ marginTop: '1rem', fontSize: '0.9rem', opacity: 0.8 }}>
                                <strong>Input Summary:</strong>
                                <div style={{ marginTop: '0.5rem' }}>
                                  <div>Crop: {predictionResult.input_data?.Item}</div>
                                  <div>Area: {predictionResult.input_data?.Area}</div>
                                  <div>Year: {predictionResult.input_data?.Year}</div>
                                  <div>Rainfall: {predictionResult.input_data?.average_rain_fall_mm_per_year} mm/year</div>
                                  <div>Pesticides: {predictionResult.input_data?.pesticides_tonnes} tonnes</div>
                                  <div>Temperature: {predictionResult.input_data?.avg_temp}°C</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </Section>
              </div>
            )}
          </>
        )}
      </main>

      {/* Modals - only show for farmers, not for officials */}
      {user?.role !== 'official' && (
        <>
          {/* Add Crop Modal - EMOJI PART REMOVED */}
          <Modal isOpen={showAddCropModal} onClose={() => setShowAddCropModal(false)} title="Add New Crop">
            <form onSubmit={handleAddCrop} style={{ display: 'grid', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#FFFFFF', fontWeight: 600 }}>Crop Name</label>
                <input
                  type="text"
                  name="cropName"
                  required
                  placeholder="Enter crop name (e.g., Rice, Barley)"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '2px solid rgba(46, 204, 113, 0.3)',
                    background: 'rgba(8, 12, 10, 0.8)',
                    color: '#FFFFFF',
                    fontSize: '1rem',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#FFFFFF', fontWeight: 600 }}>Growth Stage</label>
                <select
                  name="cropStage"
                  required
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '2px solid rgba(46, 204, 113, 0.3)',
                    background: 'rgba(8, 12, 10, 0.8)',
                    color: '#FFFFFF',
                    fontSize: '1rem',
                    boxSizing: 'border-box'
                  }}
                >
                  <option value="">Select stage</option>
                  <option value="Seedling">Seedling</option>
                  <option value="Growing">Growing</option>
                  <option value="Flowering">Flowering</option>
                  <option value="Harvesting Soon">Harvesting Soon</option>
                  <option value="Ready to Harvest">Ready to Harvest</option>
                </select>
              </div>
          
              <button type="submit" style={{
                padding: '0.75rem',
                background: 'linear-gradient(135deg, #2ECC71 0%, #149174 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: '1rem',
                marginTop: '1rem'
              }}>
                Add Crop
              </button>
            </form>
          </Modal>

          {/* Record Expense Modal */}
          <Modal isOpen={showExpenseModal} onClose={() => setShowExpenseModal(false)} title="Record Transaction">
            <form onSubmit={handleAddExpense} style={{ display: 'grid', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#FFFFFF', fontWeight: 600 }}>Transaction Type</label>
                <select
                  name="category"
                  required
                  style={{    
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '2px solid rgba(46, 204, 113, 0.3)',
                    background: 'rgba(8, 12, 10, 0.8)',
                    color: '#FFFFFF',
                    fontSize: '1rem',
                    boxSizing: 'border-box'
                  }}
                >
                  <option value="">Select type</option>
                  <option value="income">💰 Income/Sale</option>
                  <option value="expense">💸 Expense</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#FFFFFF', fontWeight: 600 }}>Description</label>
                <input
                  type="text"
                  name="expenseType"
                  required
                  placeholder="e.g., Fertilizer purchase, Crop sale"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '2px solid rgba(46, 204, 113, 0.3)',
                    background: 'rgba(8, 12, 10, 0.8)',
                    color: '#FFFFFF',
                    fontSize: '1rem',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', color: '#FFFFFF', fontWeight: 600 }}>Amount (₹)</label>
                <input
                  type="number"
                  name="amount"
                  required
                  min="0"
                  step="0.01"
                  placeholder="Enter amount"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    borderRadius: '8px',
                    border: '2px solid rgba(46, 204, 113, 0.3)',
                    background: 'rgba(8, 12, 10, 0.8)',
                    color: '#FFFFFF',
                    fontSize: '1rem',
                    boxSizing: 'border-box'
                  }}
                />
              </div>
              <button type="submit" style={{
                padding: '0.75rem',
                background: 'linear-gradient(135deg, #2ECC71 0%, #149174 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: '1rem',
                marginTop: '1rem'
              }}>
                Record Transaction
              </button>
            </form>
          </Modal>

          {/* Government Schemes Modal */}
          <Modal isOpen={showSchemesModal} onClose={() => setShowSchemesModal(false)} title="Government Schemes & Subsidies">
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
              <div style={{ display: 'grid', gap: '1rem' }}>
                {[
                  {
                    name: "PM-KISAN Samman Nidhi",
                    description: "₹6,000/year direct benefit transfer to farmers",
                    status: "✅ Eligible",
                    color: "#4ade80"
                  },
                  {
                    name: "Crop Insurance Scheme",
                    description: "Protection against crop loss due to natural calamities",
                    status: "📋 Apply Now",
                    color: "#fbbf24"
                  },
                  {
                    name: "Soil Health Card",
                    description: "Free soil testing and nutrient recommendations",
                    status: "🆕 Available",
                    color: "#2ECC71"
                  },
                  {
                    name: "Kisan Credit Card",
                    description: "Easy credit access for farming needs",
                    status: "✅ Active",
                    color: "#4ade80"
                  },
                  {
                    name: "Organic Farming Subsidy",
                    description: "50% subsidy on organic farming inputs",
                    status: "📋 Apply Now",
                    color: "#fbbf24"
                  },
                  {
                    name: "Drip Irrigation Subsidy",
                    description: "Up to 75% subsidy on micro-irrigation systems",
                    status: "🆕 Available",
                    color: "#2ECC71"
                  }
                ].map((scheme, index) => (
                  <div key={index} style={{
                    padding: '1rem',
                    background: 'rgba(46, 204, 113, 0.05)',
                    border: '1px solid rgba(46, 204, 113, 0.2)',
                    borderRadius: '8px'
                  }}>
                    <h4 style={{ color: '#2ECC71', margin: '0 0 0.5rem 0' }}>{scheme.name}</h4>
                    <p style={{ color: '#FFFFFF', margin: '0 0 0.5rem 0', fontSize: '0.9rem' }}>{scheme.description}</p>
                    <span style={{ color: scheme.color, fontWeight: 600, fontSize: '0.9rem' }}>{scheme.status}</span>
                  </div>
                ))}
              </div>
              <button onClick={() => setShowSchemesModal(false)} style={{
                width: '100%',
                padding: '0.75rem',
                background: 'linear-gradient(135deg, #2ECC71 0%, #149174 100%)',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 600,
                cursor: 'pointer',
                fontSize: '1rem',
                marginTop: '1.5rem'
              }}>
                Close
              </button>
            </div>
          </Modal>
        </>
      )}
    </div>
  )
}

// ---------------- App Router ----------------
function App() {
  return (
    <>
      {/* 🚀 Your existing routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;