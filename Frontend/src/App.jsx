import { useState } from 'react'
import axios from 'axios'

function App() {
  const [activeTab, setActiveTab] = useState('auth')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [token, setToken] = useState('')
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('info')
  const [resource1Result, setResource1Result] = useState(null)
  const [resource2Result, setResource2Result] = useState(null)

  const AUTH_BASE = 'https://localhost:5001'
  const RESOURCE1_BASE = 'https://localhost:5002'
  const RESOURCE2_BASE = 'https://localhost:5003'

  const showMessage = (msg, type = 'info') => {
    setMessage(msg)
    setMessageType(type)
    setTimeout(() => setMessage(''), 5000)
  }

  const handleRegister = async () => {
    try {
      await axios.post(`${AUTH_BASE}/api/auth/register`, {
        username,
        password
      })
      showMessage('User registered successfully!', 'success')
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.message || 'Registration failed'
      console.error('Register Error:', errorMsg)
      showMessage(errorMsg, 'error')
    }
  }

  const handleLogin = async () => {
    try {
      const response = await axios.post(`${AUTH_BASE}/api/auth/login`, {
        username,
        password
      })
      setToken(response.data.token)
      showMessage('Login successful! Token received.', 'success')
    } catch (error) {
      const errorMsg = error.response?.data?.message || error.message || 'Login failed'
      console.error('Login Error:', errorMsg)
      showMessage(errorMsg, 'error')
    }
  }

  const testResource1 = async (withToken = true) => {
    try {
      const headers = withToken ? { Authorization: `Bearer ${token}` } : {}
      const response = await axios.get(`${RESOURCE1_BASE}/api/resource1/data`, { headers })
      setResource1Result({
        success: true,
        data: response.data,
        status: 200
      })
      showMessage('Resource Service 1: Access granted (200 OK)', 'success')
    } catch (error) {
      const status = error.response?.status || 'Network Error'
      const errorMsg = error.response?.data?.message || error.message || 'Unknown error'
      setResource1Result({
        success: false,
        status: status,
        message: errorMsg
      })
      console.error('Resource1 Error:', {status, errorMsg, fullError: error})
      showMessage(`Resource Service 1 Error (${status}): ${errorMsg}`, 'error')
    }
  }

  const testResource2 = async (withToken = true) => {
    try {
      const headers = withToken ? { Authorization: `Bearer ${token}` } : {}
      const response = await axios.get(`${RESOURCE2_BASE}/api/resource2/data`, { headers })
      setResource2Result({
        success: true,
        data: response.data,
        status: 200
      })
      showMessage('Resource Service 2: Access granted (200 OK)', 'success')
    } catch (error) {
      const status = error.response?.status || 'Network Error'
      const errorMsg = error.response?.data?.message || error.message || 'Unknown error'
      setResource2Result({
        success: false,
        status: status,
        message: errorMsg
      })
      console.error('Resource2 Error:', {status, errorMsg, fullError: error})
      showMessage(`Resource Service 2 Error (${status}): ${errorMsg}`, 'error')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">
            🔐 Microservices JWT Auth System
          </h1>
          <p className="text-xl text-gray-300">
            Test Dashboard - Auth Service + 2 Resource Services + AI Module
          </p>
        </div>

        {/* Message Alert */}
        {message && (
          <div className={`max-w-4xl mx-auto mb-6 p-4 rounded-lg ${
            messageType === 'success' ? 'bg-green-500 text-white' :
            messageType === 'error' ? 'bg-red-500 text-white' :
            'bg-blue-500 text-white'
          }`}>
            {message}
          </div>
        )}

        {/* Tab Navigation */}
        <div className="max-w-4xl mx-auto mb-8">
          <div className="flex space-x-2 bg-slate-800 p-2 rounded-lg">
            <button
              onClick={() => setActiveTab('auth')}
              className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
                activeTab === 'auth'
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'text-gray-300 hover:bg-slate-700'
              }`}
            >
              🔑 Auth Service
            </button>
            <button
              onClick={() => setActiveTab('resource1')}
              className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
                activeTab === 'resource1'
                  ? 'bg-purple-600 text-white shadow-lg'
                  : 'text-gray-300 hover:bg-slate-700'
              }`}
            >
              📡 Resource Service 1
            </button>
            <button
              onClick={() => setActiveTab('resource2')}
              className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
                activeTab === 'resource2'
                  ? 'bg-pink-600 text-white shadow-lg'
                  : 'text-gray-300 hover:bg-slate-700'
              }`}
            >
              📡 Resource Service 2
            </button>
          </div>
        </div>

        {/* Auth Service Tab */}
        {activeTab === 'auth' && (
          <div className="max-w-2xl mx-auto bg-slate-800 rounded-2xl p-8 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-6">Auth Service</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-gray-300 mb-2 font-semibold">Username</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-slate-700 text-white border-2 border-slate-600 focus:border-blue-500 focus:outline-none transition-colors"
                  placeholder="Enter username"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2 font-semibold">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-slate-700 text-white border-2 border-slate-600 focus:border-blue-500 focus:outline-none transition-colors"
                  placeholder="Enter password"
                />
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={handleRegister}
                  className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-lg transition-colors shadow-lg"
                >
                  📝 Register
                </button>
                <button
                  onClick={handleLogin}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors shadow-lg"
                >
                  🔐 Login
                </button>
              </div>

              {token && (
                <div className="mt-6 p-4 bg-slate-700 rounded-lg">
                  <h3 className="text-green-400 font-semibold mb-2">✅ JWT Token Received:</h3>
                  <div className="bg-slate-900 p-3 rounded text-xs text-gray-300 break-all font-mono">
                    {token}
                  </div>
                  <p className="text-gray-400 mt-2 text-sm">
                    Token expires in 30 minutes
                  </p>
                </div>
              )}
            </div>

            <div className="mt-8 p-4 bg-slate-700 rounded-lg">
              <h3 className="text-yellow-400 font-semibold mb-2">ℹ️ Features:</h3>
              <ul className="text-gray-300 space-y-1 text-sm">
                <li>✓ Password hashing with bcrypt</li>
                <li>✓ JWT token with HMAC-SHA256</li>
                <li>✓ 30 minute token expiry</li>
                <li>✓ In-memory user storage</li>
              </ul>
            </div>
          </div>
        )}

        {/* Resource Service 1 Tab */}
        {activeTab === 'resource1' && (
          <div className="max-w-2xl mx-auto bg-slate-800 rounded-2xl p-8 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-6">Resource Service 1</h2>
            
            <div className="space-y-6">
              <div className="p-4 bg-slate-700 rounded-lg">
                <h3 className="text-purple-400 font-semibold mb-2">🎯 JWT Token Status:</h3>
                {token ? (
                  <div className="text-green-400">✅ Token available</div>
                ) : (
                  <div className="text-red-400">❌ No token - Login first</div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => testResource1(false)}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 rounded-lg transition-colors shadow-lg"
                >
                  ❌ Test Without Token
                  <div className="text-xs mt-1 opacity-75">Expected: 401</div>
                </button>
                <button
                  onClick={() => testResource1(true)}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-6 rounded-lg transition-colors shadow-lg"
                  disabled={!token}
                >
                  ✅ Test With Token
                  <div className="text-xs mt-1 opacity-75">Expected: 200</div>
                </button>
              </div>

              {resource1Result && (
                <div className={`p-4 rounded-lg ${
                  resource1Result.success ? 'bg-green-900' : 'bg-red-900'
                }`}>
                  <h3 className={`font-semibold mb-2 ${
                    resource1Result.success ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {resource1Result.success ? '✅ Success' : '❌ Failed'}
                  </h3>
                  <div className="text-white">
                    <p>Status: {resource1Result.status}</p>
                    {resource1Result.data && (
                      <div className="mt-2 text-sm">
                        <p>Message: {resource1Result.data.message}</p>
                        <p>Username: {resource1Result.data.username}</p>
                        <p>Timestamp: {resource1Result.data.timestamp}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 p-4 bg-slate-700 rounded-lg">
              <h3 className="text-yellow-400 font-semibold mb-2">ℹ️ Features:</h3>
              <ul className="text-gray-300 space-y-1 text-sm">
                <li>✓ JWT validation middleware</li>
                <li>✓ Protected endpoints</li>
                <li>✓ Returns 401 without token</li>
                <li>✓ Returns 200 with valid token</li>
              </ul>
            </div>
          </div>
        )}

        {/* Resource Service 2 Tab */}
        {activeTab === 'resource2' && (
          <div className="max-w-2xl mx-auto bg-slate-800 rounded-2xl p-8 shadow-2xl">
            <h2 className="text-3xl font-bold text-white mb-6">Resource Service 2</h2>
            
            <div className="space-y-6">
              <div className="p-4 bg-slate-700 rounded-lg">
                <h3 className="text-pink-400 font-semibold mb-2">🎯 JWT Token Status:</h3>
                {token ? (
                  <div className="text-green-400">✅ Token available</div>
                ) : (
                  <div className="text-red-400">❌ No token - Login first</div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => testResource2(false)}
                  className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-6 rounded-lg transition-colors shadow-lg"
                >
                  ❌ Test Without Token
                  <div className="text-xs mt-1 opacity-75">Expected: 401</div>
                </button>
                <button
                  onClick={() => testResource2(true)}
                  className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-6 rounded-lg transition-colors shadow-lg"
                  disabled={!token}
                >
                  ✅ Test With Token
                  <div className="text-xs mt-1 opacity-75">Expected: 200</div>
                </button>
              </div>

              {resource2Result && (
                <div className={`p-4 rounded-lg ${
                  resource2Result.success ? 'bg-green-900' : 'bg-red-900'
                }`}>
                  <h3 className={`font-semibold mb-2 ${
                    resource2Result.success ? 'text-green-400' : 'text-red-400'
                  }`}>
                    {resource2Result.success ? '✅ Success' : '❌ Failed'}
                  </h3>
                  <div className="text-white">
                    <p>Status: {resource2Result.status}</p>
                    {resource2Result.data && (
                      <div className="mt-2 text-sm">
                        <p>Message: {resource2Result.data.message}</p>
                        <p>Username: {resource2Result.data.username}</p>
                        <p>Timestamp: {resource2Result.data.timestamp}</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-8 p-4 bg-slate-700 rounded-lg">
              <h3 className="text-yellow-400 font-semibold mb-2">ℹ️ Features:</h3>
              <ul className="text-gray-300 space-y-1 text-sm">
                <li>✓ JWT validation middleware</li>
                <li>✓ Protected endpoints</li>
                <li>✓ Returns 401 without token</li>
                <li>✓ Returns 200 with valid token</li>
              </ul>
            </div>
          </div>
        )}

        {/* AI Module Info */}
        <div className="max-w-4xl mx-auto mt-8 bg-gradient-to-r from-indigo-900 to-purple-900 rounded-2xl p-8 shadow-2xl">
          <h2 className="text-3xl font-bold text-white mb-6">🤖 AI Module - Isolation Forest</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-800 p-6 rounded-lg">
              <h3 className="text-green-400 font-semibold mb-3">✅ Training Complete</h3>
              <ul className="text-gray-300 space-y-2 text-sm">
                <li>• 200 normal login samples generated</li>
                <li>• Isolation Forest model trained</li>
                <li>• Model saved as isolation_forest.pkl</li>
                <li>• Contamination: 10%</li>
              </ul>
            </div>
            <div className="bg-slate-800 p-6 rounded-lg">
              <h3 className="text-blue-400 font-semibold mb-3">📊 Model Stats</h3>
              <ul className="text-gray-300 space-y-2 text-sm">
                <li>• Normal samples detected: 180/200</li>
                <li>• Anomalies detected: 20/200</li>
                <li>• Average anomaly score: 0.0662</li>
                <li>• Algorithm: Isolation Forest</li>
              </ul>
            </div>
          </div>
          <div className="mt-6 p-4 bg-slate-800 rounded-lg">
            <p className="text-gray-300 text-sm">
              <strong className="text-yellow-400">To train the model:</strong> 
              <code className="bg-slate-900 px-2 py-1 rounded ml-2">cd AIModule && source venv/bin/activate && python train.py</code>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-400">
          <p>Microservices JWT Auth System - 40 Points Project</p>
          <p className="text-sm mt-2">ASP.NET Core + Python + React</p>
        </div>
      </div>
    </div>
  )
}

export default App
