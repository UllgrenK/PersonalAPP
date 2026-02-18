import { useState, useEffect } from 'react'

export default function Quote() {
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(true)

  const quotes = [
    {
      text: "The only way to do great work is to love what you do.",
      author: "Steve Jobs"
    },
    {
      text: "Innovation distinguishes between a leader and a follower.",
      author: "Steve Jobs"
    },
    {
      text: "Life is what happens when you're busy making other plans.",
      author: "John Lennon"
    },
    {
      text: "The future belongs to those who believe in the beauty of their dreams.",
      author: "Eleanor Roosevelt"
    },
    {
      text: "It is during our darkest moments that we must focus to see the light.",
      author: "Aristotle"
    },
    {
      text: "The only impossible journey is the one you never begin.",
      author: "Tony Robbins"
    },
    {
      text: "Success is not final, failure is not fatal.",
      author: "Winston Churchill"
    },
    {
      text: "Believe you can and you're halfway there.",
      author: "Theodore Roosevelt"
    },
    {
      text: "The best time to plant a tree was 20 years ago. The second best time is now.",
      author: "Chinese Proverb"
    },
    {
      text: "Don't watch the clock; do what it does. Keep going.",
      author: "Sam Levenson"
    }
  ]

  useEffect(() => {
    const getQuoteOfDay = () => {
      // Use date to ensure same quote throughout the day
      const today = new Date().toDateString()
      const lastQuoteDate = localStorage.getItem('quoteDate')
      
      if (lastQuoteDate !== today) {
        const randomIndex = Math.floor(Math.random() * quotes.length)
        const selectedQuote = quotes[randomIndex]
        localStorage.setItem('quote', JSON.stringify(selectedQuote))
        localStorage.setItem('quoteDate', today)
        setQuote(selectedQuote)
      } else {
        const savedQuote = localStorage.getItem('quote')
        if (savedQuote) {
          setQuote(JSON.parse(savedQuote))
        } else {
          const randomIndex = Math.floor(Math.random() * quotes.length)
          const selectedQuote = quotes[randomIndex]
          setQuote(selectedQuote)
        }
      }
      setLoading(false)
    }

    getQuoteOfDay()
  }, [])

  if (loading) {
    return (
      <div className="card">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-3/4"></div>
          <div className="h-6 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="card bg-gradient-to-br from-primary-50 to-blue-50 border-l-4 border-primary-600">
      <h2 className="text-lg font-bold text-secondary-700 mb-4">Daily Inspiration</h2>
      {quote && (
        <div className="space-y-3">
          <p className="text-lg italic text-secondary-700">"{quote.text}"</p>
          <p className="text-sm text-primary-600 font-medium">— {quote.author}</p>
        </div>
      )}
    </div>
  )
}
