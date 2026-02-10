import { useState, useRef, useEffect } from 'react'

export default function Chatbot() {
  const [messages, setMessages] = useState([]) // {sender: 'user'|'bot', text, results}
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const listRef = useRef(null)

  useEffect(() => {
    // auto-scroll to bottom
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight
    }
  }, [messages])

  const sendMessage = async () => {
  const text = message.trim()
  if (!text) return

  // optimistic add
  setMessages((m) => [...m, { sender: 'user', text }])
  setMessage('')
    setLoading(true)

    try {
      // First try the Node chatbot service (richer parser) on port 4000
      let res
      try {
        res = await fetch('http://localhost:4000/nlquery', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: text })
        })
      } catch (nodeErr) {
        // if Node service isn't reachable, fall back to Flask backend
        res = await fetch('http://localhost:5000/query', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: text })
        })
      }

      const data = await res.json()

      // Accept multiple backend shapes. Node tends to return { success, sql, results } or { parsed, sql, rows }
      const rows = data.results || data.rows || data.data || data.rows_affected || null

      if (rows && Array.isArray(rows)) {
        setMessages((m) => [...m, { sender: 'bot', text: data.sql || data.message || 'Results', results: rows }])
      } else if (data.success === false) {
        // Friendly handling for parser NO_MATCH
        if (data.error === 'NO_MATCH') {
          setMessages((m) => [...m, { sender: 'bot', text: "I couldn't understand that. Try: 'show all farmers', 'show farmers who grow rice', or click Debug." }])
        } else {
          setMessages((m) => [...m, { sender: 'bot', text: data.error || 'Could not process query' }])
        }
      } else if (data.message) {
        setMessages((m) => [...m, { sender: 'bot', text: data.message }])
      } else if (typeof data === 'string') {
        setMessages((m) => [...m, { sender: 'bot', text: data }])
      } else {
        // Last resort: show the whole response for debugging
        setMessages((m) => [...m, { sender: 'bot', text: JSON.stringify(data) }])
      }
    } catch (err) {
      setMessages((m) => [...m, { sender: 'bot', text: `Network error: ${err.message}` }])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      if (!loading) sendMessage()
    }
  }

  const renderBubble = (msg, i) => {
    if (msg.results && msg.results.length > 0) {
      const rows = msg.results
      const keys = Object.keys(rows[0] || {})
      return (
        <div key={i} style={{ marginBottom: 12 }}>
          <div style={{ marginBottom: 8, color: '#9ae6b4', fontWeight: 700 }}>{msg.text}</div>
          <div style={{ overflowX: 'auto', borderRadius: 8 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', background: '#07160f' }}>
              <thead>
                <tr>
                  {keys.map((k) => (
                    <th key={k} style={{ padding: 8, textAlign: 'left', borderBottom: '1px solid rgba(255,255,255,0.06)', color: '#9ae6b4' }}>{k}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, ri) => (
                  <tr key={ri}>
                    {keys.map((k) => (
                      <td key={k} style={{ padding: 8, borderBottom: '1px solid rgba(255,255,255,0.03)', color: '#c6f6d5' }}>{String(r[k] ?? '')}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )
    }

    const isUser = msg.sender === 'user'
    return (
      <div key={i} style={{ display: 'flex', justifyContent: isUser ? 'flex-end' : 'flex-start', marginBottom: 10 }}>
        <div style={{
          maxWidth: '78%',
          padding: '10px 14px',
          borderRadius: 12,
          background: isUser ? 'linear-gradient(180deg,#065f46,#047857)' : 'linear-gradient(180deg,#052e1f,#08321f)',
          color: '#e6fffb',
          boxShadow: isUser ? '0 6px 18px rgba(16,185,129,0.12)' : '0 6px 18px rgba(2,6,23,0.3)'
        }}>{msg.text}</div>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', minHeight: 520 }}>
      <div style={{ padding: '12px 16px', borderBottom: '1px solid rgba(255,255,255,0.03)', display: 'flex', alignItems: 'center', gap: 12 }}>
        <h3 style={{ margin: 0, color: '#d1fae5' }}>FarmGuide Chatbot</h3>
        <div style={{ color: '#9ae6b4' }}>Ask something like: show all farmers or get prediction for farmer id 1</div>
      </div>

      <div ref={listRef} style={{ padding: 16, background: '#04140d', flex: 1, overflowY: 'auto' }}>
        {messages.length === 0 && (
          <div style={{ color: '#9ae6b4' }}>No messages yet. Try: "show all farmers"</div>
        )}
        {messages.map((m, i) => renderBubble(m, i))}

        {/* sticky input inside the scrollable messages container */}
        <div style={{ position: 'sticky', bottom: 0, marginTop: 12, padding: 12, display: 'flex', gap: 8, alignItems: 'center', background: 'linear-gradient(180deg, rgba(2,6,23,0.6), rgba(2,6,23,0.9))', borderRadius: 10 }}>
            <textarea
              aria-label="chat-input"
              rows={3}
              autoFocus
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={'Ask something like: show all farmers or get prediction for farmer id 1'}
              style={{ flex: 1, minWidth: 0, minHeight: 64, maxHeight: 200, padding: 12, borderRadius: 10, border: '1px solid rgba(255,255,255,0.06)', background: '#051914', color: '#d1fae5', resize: 'vertical', zIndex: 2 }}
            />

            <button onClick={() => !loading && sendMessage()} disabled={loading} style={{
              flex: '0 0 120px', minWidth: 110, padding: '10px 14px', borderRadius: 10, background: loading ? 'rgba(16,185,129,0.4)' : 'linear-gradient(180deg,#10b981,#059669)',
              color: '#052e1f', fontWeight: 700, border: 'none', cursor: loading ? 'not-allowed' : 'pointer', boxShadow: '0 6px 18px rgba(2,6,23,0.3)'
            }}>{loading ? 'Sending...' : 'Send'}</button>
        </div>
      </div>
    </div>
  )
}
