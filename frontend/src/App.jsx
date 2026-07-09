import { useState, useEffect } from 'react'
import axios from 'axios'

function App() {
  const [selectedFile, setSelectedFile] = useState(null)
  const [bugData, setBugData] = useState(null)
  const [moistureData, setMoistureData] = useState(null)
  const [loading, setLoading] = useState(false)

  // Pulls the fake moisture data when the page loads
  useEffect(() => {
    const fetchMoisture = async () => {
      const res = await axios.get("http://localhost:8000/moisture")
      setMoistureData(res.data)
    }
    fetchMoisture()
  }, [])

  const handleUpload = async () => {
    if (!selectedFile) return alert("Yo, pick an image first, man!")
    setLoading(true)
    
    const formData = new FormData()
    formData.append("file", selectedFile)

    try {
      const res = await axios.post("http://localhost:8000/detect", formData)
      setBugData(res.data)
    } catch (error) {
      console.error("Backend is sleeping, bro:", error)
    }
    setLoading(false)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)', color: 'white', display: 'flex', justifyContent: 'center', alignItems: 'center', fontFamily: 'sans-serif' }}>
      
      {/* The Sick Glassmorphism Dashboard */}
      <div style={{ background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(15px)', padding: '40px', borderRadius: '20px', border: '1px solid rgba(255, 255, 255, 0.1)', boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.5)', width: '450px', textAlign: 'center' }}>
        
        <h1 style={{ color: '#00ffcc', textShadow: '0 0 10px rgba(0, 255, 204, 0.5)' }}>Factory AI Monitor</h1>
        
        {/* Moisture Sensor Display */}
        {moistureData && (
          <div style={{ marginBottom: '30px', padding: '15px', background: 'rgba(0,0,0,0.3)', borderRadius: '10px' }}>
            <h3>Ambient Moisture: {moistureData.humidity}%</h3>
            <h4 style={{ color: moistureData.status === 'CRITICAL' ? '#ff4c4c' : '#00ffcc' }}>
              Status: {moistureData.status}
            </h4>
          </div>
        )}

        {/* AI Vision Scanner */}
        <p>Upload a processing line sample for AI Bug Scan:</p>
        <input type="file" onChange={(e) => setSelectedFile(e.target.files[0])} style={{ marginBottom: '20px', width: '100%' }} />
        
        <button onClick={handleUpload} style={{ background: '#00ffcc', color: '#0f2027', padding: '12px 24px', borderRadius: '8px', border: 'none', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px', transition: '0.3s' }}>
          {loading ? 'Running Deep Scan...' : 'Scan Sample'}
        </button>

        {/* AI Results */}
        {bugData && (
          <div style={{ marginTop: '25px', padding: '15px', borderRadius: '10px', 
            border: bugData.bugs_detected > 0 ? '1px solid #ff4c4c' : '1px solid #00ffcc', 
            background: bugData.bugs_detected > 0 ? 'rgba(255, 76, 76, 0.1)' : 'rgba(0, 255, 204, 0.1)' }}>
            
            <h2 style={{ color: bugData.bugs_detected > 0 ? '#ff4c4c' : '#00ffcc' }}>
              {bugData.bugs_detected > 0 ? `🚨 ${bugData.bugs_detected} Bugs Detected! 🚨` : '✅ 0 Bugs Detected! Line Clear!'}
            </h2>
            <p>
              {bugData.bugs_detected > 0 ? 'Shut down the line immediately, dude!' : 'Everything is looking perfectly clean, man!'}
            </p>
          </div>
        )}

      </div>
    </div>
  )
}

export default App