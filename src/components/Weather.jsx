import { useState, useEffect } from 'react'

export default function Weather() {
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setLoading(true)
        // Get user's location
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            async (position) => {
              const { latitude, longitude } = position.coords
              const response = await fetch(
                `https://wttr.in/${latitude},${longitude}?format=j1`
              )
              const data = await response.json()
              const current = data.current_condition[0]
              const temp = data.nearest_area[0]
              setWeather({
                temp: current.temp_C,
                description: current.weatherDesc[0].value,
                icon: current.weatherCode,
                location: `${temp.areaName[0].value}, ${temp.country[0].value}`,
              })
              setError(null)
            },
            (err) => {
              // Fallback to default location
              fetchWeatherByLocation('London')
            }
          )
        } else {
          fetchWeatherByLocation('London')
        }
      } catch (err) {
        setError('Failed to fetch weather')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    const fetchWeatherByLocation = async (location) => {
      try {
        const response = await fetch(`https://wttr.in/${location}?format=j1`)
        const data = await response.json()
        const current = data.current_condition[0]
        const temp = data.nearest_area[0]
        setWeather({
          temp: current.temp_C,
          description: current.weatherDesc[0].value,
          icon: current.weatherCode,
          location: `${temp.areaName[0].value}, ${temp.country[0].value}`,
        })
        setError(null)
      } catch (err) {
        setError('Failed to fetch weather')
      } finally {
        setLoading(false)
      }
    }

    fetchWeather()
  }, [])

  const getWeatherEmoji = (code) => {
    if (code < 300) return '⛈️'
    if (code < 400) return '🌧️'
    if (code < 600) return '🌧️'
    if (code < 700) return '❄️'
    if (code === 800) return '☀️'
    if (code < 900) return '☁️'
    return '🌤️'
  }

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

  if (error) {
    return (
      <div className="card bg-red-50">
        <p className="text-red-600">{error}</p>
      </div>
    )
  }

  return (
    <div className="card">
      <h2 className="text-2xl font-bold text-secondary-700 mb-4">Weather</h2>
      {weather && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-5xl font-bold text-primary-600">{weather.temp}°C</p>
              <p className="text-secondary-500 mt-1">{weather.description}</p>
            </div>
            <div className="text-6xl">{getWeatherEmoji(weather.icon)}</div>
          </div>
          <p className="text-sm text-secondary-500">{weather.location}</p>
        </div>
      )}
    </div>
  )
}
