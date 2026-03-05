import { useState, useEffect } from 'react'

export default function Weather() {
  const [weather, setWeather] = useState(null)
  const [hourlyForecast, setHourlyForecast] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let isMounted = true

    const fetchWeather = async () => {
      try {
        setLoading(true)
        setError(null)

        let data = null
        
        // Always start with Helsinki as the reliable default
        try {
          const response = await fetch('https://wttr.in/Helsinki?format=j1', {
            cache: 'no-cache'
          })

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`)
          }

          data = await response.json()
        } catch (err) {
          console.error('Weather fetch error:', err)
          if (!isMounted) return
          
          setError('Unable to load weather. Please check your internet connection and refresh the page.')
          setWeather(null)
          setHourlyForecast([])
          setLoading(false)
          return
        }

        if (!isMounted) return

        // Parse the data safely
        const current = data.current_condition?.[0]
        const temp = data.nearest_area?.[0]

        if (!current || !temp) {
          throw new Error('Invalid weather data received')
        }

        setWeather({
          temp: current.temp_C,
          description: current.weatherDesc[0].value,
          icon: current.weatherCode,
          location: `${temp.areaName[0].value}, ${temp.country[0].value}`,
          humidity: current.humidity,
          windSpeed: current.windspeedKmph,
          feelsLike: current.FeelsLikeC,
        })

        const todayForecast = data.weather?.[0]?.hourly?.slice(0, 12) || []
        setHourlyForecast(todayForecast)
        setError(null)
        setLoading(false)
      } catch (err) {
        console.error('Weather parse error:', err)
        if (!isMounted) return

        setError('Failed to load weather data. Please refresh the page.')
        setWeather(null)
        setHourlyForecast([])
        setLoading(false)
      }
    }

    fetchWeather()

    return () => {
      isMounted = false
    }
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

  const formatTime = (timeStr) => {
    // Convert 24-hour format (0, 100, 200, etc.) to 12-hour
    const hour = Math.floor(parseInt(timeStr) / 100)
    if (hour === 0) return '12 AM'
    if (hour < 12) return `${hour} AM`
    if (hour === 12) return '12 PM'
    return `${hour - 12} PM`
  }

  if (loading) {
    return (
      <div className="card">
        <h2 className="text-2xl font-bold text-secondary-700 mb-6">Weather</h2>
        <div className="space-y-6">
          {/* Loading Animation */}
          <div className="flex items-center justify-center gap-4">
            <div className="flex gap-1">
              <div className="w-3 h-3 bg-primary-600 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
              <div className="w-3 h-3 bg-primary-600 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              <div className="w-3 h-3 bg-primary-600 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
            </div>
            <div className="text-4xl">🌤️</div>
          </div>

          <div className="text-center space-y-2">
            <p className="text-lg font-semibold text-secondary-700">Fetching weather...</p>
            <p className="text-sm text-gray-500">This usually takes a few seconds</p>
          </div>

          {/* Skeleton Loaders */}
          <div className="space-y-4">
            <div className="animate-pulse space-y-3">
              <div className="h-12 bg-gray-200 rounded-lg w-2/3"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/3"></div>
            </div>
            
            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-200">
              <div className="animate-pulse h-20 bg-gray-100 rounded-lg"></div>
              <div className="animate-pulse h-20 bg-gray-100 rounded-lg"></div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="card bg-gradient-to-br from-red-50 to-orange-50 border-l-4 border-red-500">
        <h2 className="text-lg font-bold text-secondary-700 mb-2">Weather</h2>
        <div className="flex gap-3">
          <div className="text-3xl">⚠️</div>
          <div className="text-sm">
            <p className="text-red-700 font-semibold mb-1">Unable to Load Weather</p>
            <p className="text-red-600 text-xs mb-2">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-red-600 hover:bg-red-700 text-white font-medium py-1 px-3 text-sm rounded transition-colors duration-200"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card animate-fade-in">
      <h2 className="text-lg font-bold text-secondary-700 mb-3">Weather</h2>
      {weather && (
        <div className="space-y-4">
          {/* Current Weather */}
          <div className="space-y-2">
            <div className="flex items-center justify-between animate-slide-in-left">
              <div>
                <p className="text-4xl font-bold text-primary-600 animate-pulse">
                  {weather.temp}°C
                </p>
                <p className="text-secondary-500 text-sm mt-0.5">{weather.description}</p>
                <p className="text-xs text-gray-400 mt-0.5">Feels like {weather.feelsLike}°C</p>
              </div>
              <div className="text-5xl">
                {getWeatherEmoji(weather.icon)}
              </div>
            </div>
            <p className="text-xs text-secondary-500">{weather.location}</p>

            {/* Weather Details */}
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-200">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-2 rounded animate-slide-in-left" style={{ animationDelay: '0.1s' }}>
                <p className="text-xs text-gray-600">Humidity</p>
                <p className="text-base font-semibold text-primary-600">{weather.humidity}%</p>
              </div>
              <div className="bg-gradient-to-br from-cyan-50 to-cyan-100 p-2 rounded animate-slide-in-right" style={{ animationDelay: '0.2s' }}>
                <p className="text-xs text-gray-600">Wind</p>
                <p className="text-base font-semibold text-primary-600">{weather.windSpeed} km/h</p>
              </div>
            </div>
          </div>

          {/* Hourly Forecast */}
          {hourlyForecast.length > 0 && (
            <div className="pt-3 border-t border-gray-200">
              <h3 className="text-xs font-semibold text-secondary-700 mb-2">Today's Hourly</h3>
              <div className="overflow-x-auto">
                <div className="flex gap-1">
                  {hourlyForecast.map((hour, idx) => (
                    <div
                      key={idx}
                      className="flex-shrink-0 bg-gradient-to-b from-primary-50 to-white p-2 rounded border border-primary-100 text-center min-w-max hover:shadow-md hover:scale-105 transition-all duration-200 animate-slide-in-up"
                      style={{ animationDelay: `${idx * 0.05}s` }}
                    >
                      <p className="text-xs font-medium text-secondary-600">
                        {formatTime(hour.time)}
                      </p>
                      <p className="text-lg my-0.5">
                        {getWeatherEmoji(hour.weatherCode)}
                      </p>
                      <p className="text-xs font-bold text-primary-600">
                        {hour.temp_C}°C
                      </p>
                      <p className="text-xs text-gray-500 mt-0.5">
                        💧 {hour.humidity}%
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
