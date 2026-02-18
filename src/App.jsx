import { useState, useEffect } from 'react'
import Weather from './components/Weather'
import TodoList from './components/TodoList'
import Quote from './components/Quote'

function App() {
  return (
    <div className="min-h-screen p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl md:text-6xl font-bold text-secondary-700 mb-2">
            My Dashboard
          </h1>
          <p className="text-secondary-500 text-lg">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Weather and Quote */}
          <div className="lg:col-span-1 space-y-8">
            <Weather />
            <Quote />
          </div>

          {/* Right Column - Todo List */}
          <div className="lg:col-span-2">
            <TodoList />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
