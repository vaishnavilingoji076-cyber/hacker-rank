import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Editor from '@monaco-editor/react'
import toast from 'react-hot-toast'
import { useParams } from 'react-router-dom'
import '../styles/CodeEditor.css'

function CodeEditor() {
  const { id } = useParams()
  const [problem, setProblem] = useState(null)
  const [code, setCode] = useState('')
  const [language, setLanguage] = useState('javascript')
  const [output, setOutput] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchProblem()
  }, [id])

  const fetchProblem = async () => {
    try {
      const response = await axios.get(`/api/problems/${id}`)
      setProblem(response.data)
      if (response.data.boilerplate && response.data.boilerplate[language]) {
        setCode(response.data.boilerplate[language])
      }
      setLoading(false)
    } catch (error) {
      console.error('Error fetching problem:', error)
      setLoading(false)
    }
  }

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage)
    if (problem && problem.boilerplate && problem.boilerplate[newLanguage]) {
      setCode(problem.boilerplate[newLanguage])
    }
  }

  const handleSubmit = async () => {
    if (!code.trim()) {
      toast.error('Code cannot be empty')
      return
    }

    setSubmitting(true)
    try {
      const token = localStorage.getItem('token')
      const response = await axios.post('/api/submissions/submit', {
        problemId: id,
        code,
        language
      }, {
        headers: { Authorization: `Bearer ${token}` }
      })

      toast.success('Code submitted successfully!')
      setOutput(response.data.message)
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error submitting code')
    } finally {
      setSubmitting(false)
    }
  }

  const handleRun = () => {
    // This would execute the code in a sandbox
    toast.success('Running code...')
  }

  if (loading) return <div className="loading">Loading problem...</div>

  return (
    <div className="code-editor-container">
      <div className="problem-section">
        <h2>{problem?.title}</h2>
        <p className={`difficulty ${problem?.difficulty.toLowerCase()}`}>
          {problem?.difficulty}
        </p>
        
        <div className="problem-description">
          <h3>Description</h3>
          <p>{problem?.description}</p>
        </div>

        <div className="examples">
          <h3>Examples</h3>
          {problem?.examples.map((example, idx) => (
            <div key={idx} className="example">
              <h4>Example {idx + 1}</h4>
              <div className="input">
                <strong>Input:</strong> {example.input}
              </div>
              <div className="output">
                <strong>Output:</strong> {example.output}
              </div>
              {example.explanation && (
                <div className="explanation">
                  <strong>Explanation:</strong> {example.explanation}
                </div>
              )}
            </div>
          ))}
        </div>

        {output && (
          <div className="output-section">
            <h3>Output</h3>
            <pre>{output}</pre>
          </div>
        )}
      </div>

      <div className="editor-section">
        <div className="editor-toolbar">
          <select 
            value={language} 
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="language-select"
          >
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="cpp">C++</option>
          </select>

          <div className="buttons">
            <button 
              onClick={handleRun}
              className="btn btn-run"
              disabled={submitting}
            >
              Run Code
            </button>
            <button 
              onClick={handleSubmit}
              className="btn btn-submit"
              disabled={submitting}
            >
              {submitting ? 'Submitting...' : 'Submit'}
            </button>
          </div>
        </div>

        <Editor
          height="600px"
          language={language}
          value={code}
          onChange={(value) => setCode(value)}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
          }}
        />
      </div>
    </div>
  )
}

export default CodeEditor
