import { useState, useEffect, useCallback, useMemo, memo } from 'react'
import './App.css'

// FIX: Debounce utility function
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value)
  
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)
    
    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])
  
  return debouncedValue
}

// FIX: Added React.memo to prevent unnecessary re-renders
const Hero = memo(function Hero() {
  return (
    <div className="container">
      <div className="main-wrapper">
        <div className="content-area">
          <div className="dashboard-wrapper">
            <div className="hero-section">
              <div className="hero-content">
                <div className="hero-image-container">
                  {/* FIX: Added width and height attributes to prevent layout shift */}
                  <img 
                    src="/hero-image.png" 
                    alt="Hero" 
                    className="hero-image"
                    width="1200"
                    height="600"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
})

// FIX: Removed blocking operation and added debouncing
const SearchFilter = memo(function SearchFilter({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('')
  const debouncedSearchTerm = useDebounce(searchTerm, 300)

  // FIX: Use useCallback to memoize the handler
  const handleChange = useCallback((e) => {
    setSearchTerm(e.target.value)
  }, [])
  
  // FIX: Only call onSearch when debounced value changes
  useEffect(() => {
    onSearch(debouncedSearchTerm)
  }, [debouncedSearchTerm, onSearch])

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
})

// FIX: Added React.memo and useMemo for optimization
const LargeList = memo(function LargeList({ items, searchTerm }) {
  // FIX: Use useMemo to avoid recalculating on every render
  const filteredItems = useMemo(() => 
    items.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    ),
    [items, searchTerm]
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
})

// FIX: Reserve space to prevent layout shift
const AdBanner = memo(function AdBanner() {
  const [showAd, setShowAd] = useState(false)

  useEffect(() => {
    // FIX: Show ad after 3 seconds (still delayed, but space is reserved)
    setTimeout(() => {
      setShowAd(true)
    }, 3000)
  }, [])

  // FIX: Always render container to reserve space
  if (!showAd) return <div className="ad-banner-placeholder" style={{ minHeight: '100px' }} />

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
})

// FIX: Added skeleton loader to prevent layout shift
const Comments = memo(function Comments() {
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // FIX: Load comments after delay (still async, but with skeleton)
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
  
  // FIX: Skeleton loader with reserved space
  const SkeletonComment = () => (
    <div className="comment-item skeleton">
      <div className="skeleton-line" style={{ width: '30%', height: '16px', marginBottom: '8px' }}></div>
      <div className="skeleton-line" style={{ width: '100%', height: '14px' }}></div>
    </div>
  )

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
                    // FIX: Show skeleton loaders to reserve space
                    <>
                      <SkeletonComment />
                      <SkeletonComment />
                      <SkeletonComment />
                      <SkeletonComment />
                    </>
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
})

function App() {
  const [searchTerm, setSearchTerm] = useState('')
  const [items, setItems] = useState([])
  
  // FIX: Memoize the search handler
  const handleSearch = useCallback((term) => {
    setSearchTerm(term)
  }, [])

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
      <SearchFilter onSearch={handleSearch} />
      <LargeList items={items} searchTerm={searchTerm} />
      <Comments />
    </div>
  )
}

export default App
