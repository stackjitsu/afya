import './Home.css'
import { useState } from 'react'
import axios from 'axios'
import clinicImg from '../../assets/images/clinic.jpg'

function Home() {
  const [response, setResponse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const formatResponse = (text) => {
    let html = text
      // Convert #### headers
      .replace(/^#### (.+)$/gm, '<h4>$1</h4>')
      // Convert ### headers
      .replace(/^### (.+)$/gm, '<h3>$1</h3>')
      // Convert ** bold **
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      // Convert * italic *
      .replace(/(?<!\*)\*(?!\*)(.+?)\*(?!\*)/g, '<em>$1</em>')
      // Convert line breaks to paragraphs
      .split('\n\n')
      .map(para => {
        if (para.startsWith('<h3>') || para.startsWith('<h4>') || para.startsWith('*')) {
          return para
        }
        return `<p>${para}</p>`
      })
      .join('')
      // Convert --- to hr
      .replace(/---/g, '<hr>')

    return html
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResponse(null)

    try {
      const formData = new FormData(e.target)
      const prompt = formData.get('symptoms')

      if (!prompt || !prompt.trim()) {
        setError('Please describe your symptoms')
        setLoading(false)
        return
      }

      const { data } = await axios.post(
        'https://smartafya-y54g.onrender.com/ai',
        { 
          message: { 
            prompt: prompt.trim()
          } 
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      )

      console.log('Full response:', data)
      
      if (!data.success) {
        throw new Error(data.error || 'Failed to process symptoms')
      }

      console.log('Diagnosis data:', data.data || data.rawData)
      setResponse(data.data || data.rawData)
    } catch (err) {
      console.error('Full error:', err)
      const errorMessage = err.response?.data?.error || err.message || 'Failed to get guidance. Please try again.'
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="home" className="page home">
      <header className="home__hero" style={{ backgroundImage: `url(${clinicImg})` }}>
        <div className="home__hero-overlay" />
        <div className="home__hero-content">
          <p className="eyebrow">Symptom Check-in</p>
          <h1>Quick, calm guidance for symptoms</h1>
          <p className="home__hero-lead">
            Describe your signs and symptoms in your own words. We'll offer
            general, safety-first next steps that are easy to understand.
          </p>
        </div>
      </header>

      <div className="home__main">
        <div className="home__form-wrap">
          <h2 className="home__form-title">Describe how you feel</h2>
          <form className="home__form" onSubmit={handleSubmit} aria-describedby="home-note">
            <label className="home__label" htmlFor="symptoms">
              Your signs and symptoms
            </label>
            <textarea
              id="symptoms"
              className="home__input"
              name="symptoms"
              placeholder="e.g. headache and fever for two days, low energy"
              rows={5}
            />
            <div className="home__actions">
              <button className="home__button" type="submit" disabled={loading}>
                {loading ? 'Loading...' : 'Get next steps'}
              </button>
              <span className="home__helper">No account required</span>
            </div>
            <p className="home__note" id="home-note">
              General information only. If symptoms feel severe, sudden, or worrying,
              contact a healthcare professional.
            </p>
          </form>
        </div>

        {error && (
          <div className="home__error" role="alert">
            <p><strong>Error:</strong> {error}</p>
          </div>
        )}

        {response && (
          <div className="home__response">
            <h2 className="home__response-title">Medical Guidance</h2>
            <div className="home__response-content">
              {typeof response === 'string' ? (
                <div dangerouslySetInnerHTML={{ __html: formatResponse(response) }} />
              ) : (
                <pre>{JSON.stringify(response, null, 2)}</pre>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default Home
