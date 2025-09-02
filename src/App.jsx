import React from 'react'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 drop-shadow-lg">
          Hello World
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-white/90 font-light">
          Welcome to React with Tailwind CSS
        </p>
        <div className="mt-8">
          <button className="bg-white text-purple-600 px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-gray-100 transition-colors duration-200">
            Get Started
          </button>
        </div>
      </div>
    </div>
  )
}

export default App