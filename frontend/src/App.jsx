import { useState, useEffect } from 'react'
import './App.css'

// INTENTIONAL PERFORMANCE ERROR: No React.memo, no optimization
function Hero() {
  return (
    <div className="container">
      <div className="main-wrapper">
        <div className="content-area">
          <div className="dashboard-wrapper">
            <div className="hero-section">
              <div className="hero-content">
                <div className="hero-image-container">
                  {/* INTENTIONAL LCP ERROR: Large image without width/height attributes */}
                  <img 
                    src="/hero-image.png" 
                    alt="Hero" 
                    className="hero-image"
                    // Missing width and height attributes causes layout shift
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// INTENTIONAL INP ERROR: Heavy computation on every keystroke
function SearchFilter({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('')

  const handleChange = (e) => {
    const value = e.target.value
    setSearchTerm(value)
    
    // INTENTIONAL BLOCKING OPERATION: Block main thread for 400ms+
    const start = Date.now()
    while (Date.now() - start < 400) {
      // Busy waiting blocks the UI
      Math.random()
    }
    
    onSearch(value)
  }

  return (
    <div className="container">
      <div className="main-wrapper">
        <div className="content-area">
          <div className="dashboard-wrapper">
            <div className="search-section">
              <div className="search-container">
                <div className="search-input-wrapper">
                  <input
                    type="text"
                    className="search-input"
                    placeholder="Search items (notice the lag)..."
                    value={searchTerm}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// INTENTIONAL INP ERROR: No optimization - all 1000 items re-render on every state change
function LargeList({ items, searchTerm }) {
  // Filter items based on search
  const filteredItems = items.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="container">
      <div className="main-wrapper">
        <div className="content-area">
          <div className="dashboard-wrapper">
            <div className="list-section">
              <div className="list-container">
                <div className="list-wrapper">
                  <h2>AI Generated Analysis ({filteredItems.length} items)</h2>
                  {/* INTENTIONAL ERROR: Rendering all items without virtualization */}
                  {filteredItems.slice(0, 1000).map((item, index) => (
                    <div key={index} className="list-item">
                      <strong>{item.name}</strong>
                      <p>{item.description}</p>
                      <span>Score: {item.score.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// INTENTIONAL CLS ERROR: Ad banner injected after delay
function AdBanner() {
  const [showAd, setShowAd] = useState(false)

  useEffect(() => {
    // INTENTIONAL CLS ERROR: Show ad after 3 seconds without reserved space
    setTimeout(() => {
      setShowAd(true)
    }, 3000)
  }, [])

  if (!showAd) return null

  return (
    <div className="container">
      <div className="main-wrapper">
        <div className="content-area">
          <div className="dashboard-wrapper">
            <div className="ad-banner-section">
              <div className="ad-banner-container">
                <div className="ad-banner-content">
                  🎉 Special Offer! Limited Time Deal! 🎉
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// INTENTIONAL CLS ERROR: Dynamic content loading
function Comments() {
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // INTENTIONAL CLS ERROR: Load comments after delay without skeleton
    setTimeout(() => {
      setComments([
        { user: 'John Doe', text: 'Great analysis! This is very helpful.' },
        { user: 'Jane Smith', text: 'I found some interesting patterns here.' },
        { user: 'Bob Johnson', text: 'The AI model seems quite accurate.' },
        { user: 'Alice Williams', text: 'Looking forward to more insights!' }
      ])
      setLoading(false)
    }, 2000)
  }, [])

  return (
    <div className="container">
      <div className="main-wrapper">
        <div className="content-area">
          <div className="dashboard-wrapper">
            <div className="comments-section">
              <div className="comments-container">
                <h2>Comments</h2>
                <div className="comments-wrapper">
                  {loading ? (
                    <div className="loading">Loading comments...</div>
                  ) : (
                    comments.map((comment, index) => (
                      <div key={index} className="comment-item">
                        <strong>{comment.user}</strong>
                        <p>{comment.text}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [items, setItems] = useState([])

  useEffect(() => {
    // Generate 1000 mock items for the list
    const mockItems = []
    for (let i = 0; i < 1000; i++) {
      mockItems.push({
        name: `Analysis Item ${i + 1}`,
        description: `This is a detailed analysis report for item ${i + 1}. It contains various metrics and insights generated by our AI model.`,
        score: Math.random() * 100
      })
    }
    setItems(mockItems)
  }, [])

  return (
    <div className="app-wrapper">
      <h1>Performance Education Sandbox</h1>
      <Hero />
      <AdBanner />
      <SearchFilter onSearch={setSearchTerm} />
      <LargeList items={items} searchTerm={searchTerm} />
      <Comments />
    </div>
  )
}

export default App
