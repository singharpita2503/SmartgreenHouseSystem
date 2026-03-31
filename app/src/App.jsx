import { useEffect, useMemo, useState } from 'react'
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { SensorCard } from './components/SensorCard.jsx'
import { StatusCard } from './components/StatusCard.jsx'
import { HealthScore } from './components/HealthScore.jsx'
import greenhouseBg from './assets/bg_image.jpg'

const INITIAL_SENSORS = {
  temperature: 24,
  humidity: 60,
  soilMoisture: 45,
}

const generateReading = (prev) => {
  const jitter = (value, amount) =>
    Math.round((value + (Math.random() * 2 - 1) * amount) * 10) / 10

  return {
    temperature: jitter(prev.temperature, 1.5),
    humidity: Math.max(30, Math.min(90, jitter(prev.humidity, 3))),
    soilMoisture: Math.max(10, Math.min(80, jitter(prev.soilMoisture, 4))),
  }
}

function App() {
  const [sensors, setSensors] = useState(INITIAL_SENSORS)
  const [history, setHistory] = useState(() => {
    return Array.from({ length: 20 }).map((_, index) => ({
      id: index,
      temperature: INITIAL_SENSORS.temperature,
      humidity: INITIAL_SENSORS.humidity,
    }))
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setSensors((prev) => {
        const next = generateReading(prev)

        setHistory((current) => {
          const nextPoint = {
            id: current.length ? current[current.length - 1].id + 1 : 0,
            temperature: next.temperature,
            humidity: next.humidity,
          }
          const updated = [...current.slice(-19), nextPoint]
          return updated
        })

        return next
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  const { statusTitle, statusMessage, statusTone } = useMemo(() => {
    const { temperature, humidity, soilMoisture } = sensors

    if (soilMoisture < 25) {
      return {
        statusTitle: 'Soil is Dry – Water Needed',
        statusMessage:
          'Soil moisture has dropped below the safe threshold. Start irrigation soon to avoid plant stress.',
        statusTone: 'alert',
      }
    }

    if (temperature > 32) {
      return {
        statusTitle: 'High Temperature',
        statusMessage:
          'Greenhouse temperature is elevated. Consider increasing ventilation or shading.',
        statusTone: 'warning',
      }
    }

    if (temperature >= 20 && temperature <= 28 && humidity >= 50 && humidity <= 70) {
      return {
        statusTitle: 'Optimal Condition',
        statusMessage:
          'Temperature, humidity, and soil moisture levels are in the ideal range. Plants are thriving.',
        statusTone: 'ok',
      }
    }

    return {
      statusTitle: 'Stable Conditions',
      statusMessage:
        'Conditions are within acceptable limits. Continue monitoring to keep the greenhouse stable.',
      statusTone: 'ok',
    }
  }, [sensors])

  const healthScore = useMemo(() => {
    const { temperature, humidity, soilMoisture } = sensors

    const tempScore =
      temperature >= 18 && temperature <= 30
        ? 100
        : Math.max(0, 100 - Math.abs(24 - temperature) * 6)

    const humidityScore =
      humidity >= 45 && humidity <= 75
        ? 100
        : Math.max(0, 100 - Math.abs(60 - humidity) * 3)

    const soilScore =
      soilMoisture >= 35 && soilMoisture <= 65
        ? 100
        : Math.max(0, 100 - Math.abs(50 - soilMoisture) * 4)

    return (tempScore * 0.4 + humidityScore * 0.3 + soilScore * 0.3) / 1
  }, [sensors])

  return (
    <div
      className="min-h-screen bg-slate-950 text-slate-50"
      style={{
        backgroundImage: `url(${greenhouseBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="min-h-screen bg-slate-950/55 backdrop-blur-[2px]">
        <div className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          <header className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300/80">
                Smart Greenhouse
              </p>
              <h1 className="mt-1 text-2xl font-semibold text-emerald-100 sm:text-3xl lg:text-4xl">
                Smart Greenhouse Monitoring System
              </h1>
              <p className="mt-1 text-sm text-emerald-100/80 sm:text-base">
                Real-time insight into microclimate, soil conditions, and plant
                health – optimized for controlled environments.
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 shadow-lg shadow-black/40 backdrop-blur-xl">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300/80">
                  Live
                </p>
                <p className="text-xs text-emerald-100/90">
                  Updating every 2 seconds
                </p>
              </div>
            </div>
          </header>

          <main className="flex flex-1 flex-col gap-6 lg:grid lg:grid-cols-[2fr,1.2fr]">
            <section className="flex flex-col gap-6">
              <div className="grid gap-4 md:grid-cols-3">
                <SensorCard
                  label="Temperature"
                  value={sensors.temperature.toFixed(1)}
                  unit="°C"
                  icon={<span>🌡️</span>}
                  status={
                    sensors.temperature > 30
                      ? 'High'
                      : sensors.temperature < 18
                        ? 'Low'
                        : 'Optimal'
                  }
                />
                <SensorCard
                  label="Humidity"
                  value={sensors.humidity.toFixed(0)}
                  unit="%"
                  icon={<span>💧</span>}
                  status={
                    sensors.humidity > 75
                      ? 'High'
                      : sensors.humidity < 40
                        ? 'Low'
                        : 'Optimal'
                  }
                />
                <SensorCard
                  label="Soil Moisture"
                  value={sensors.soilMoisture.toFixed(0)}
                  unit="%"
                  icon={<span>🌱</span>}
                  status={
                    sensors.soilMoisture < 30
                      ? 'Dry'
                      : sensors.soilMoisture > 70
                        ? 'Wet'
                        : 'Healthy'
                  }
                />
              </div>

              <div className="rounded-2xl border border-emerald-500/20 bg-black/40 p-4 shadow-xl shadow-black/40 backdrop-blur-xl">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-emerald-300/80">
                      Environment Trend
                    </p>
                    <p className="text-sm text-emerald-100/80">
                      Last {history.length * 2} seconds
                    </p>
                  </div>
                </div>
                <div className="h-56 w-full min-w-0">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={history}>
                      <XAxis
                        dataKey="id"
                        tickLine={false}
                        axisLine={false}
                        tick={{ fontSize: 10, fill: '#a7f3d0' }}
                      />
                      <YAxis
                        tickLine={false}
                        axisLine={false}
                        tick={{ fontSize: 10, fill: '#a7f3d0' }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'rgba(15,23,42,0.95)',
                          borderRadius: 12,
                          border: '1px solid rgba(16,185,129,0.6)',
                          padding: 8,
                          fontSize: 12,
                        }}
                        labelStyle={{ color: '#a7f3d0' }}
                      />
                      <Line
                        type="monotone"
                        dataKey="temperature"
                        stroke="#34d399"
                        strokeWidth={2}
                        dot={false}
                        name="Temperature (°C)"
                        activeDot={{ r: 5 }}
                      />
                      <Line
                        type="monotone"
                        dataKey="humidity"
                        stroke="#22c55e"
                        strokeWidth={1.5}
                        strokeDasharray="4 4"
                        dot={false}
                        name="Humidity (%)"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </section>

            <section className="flex flex-col gap-4">
              <StatusCard
                title={statusTitle}
                message={statusMessage}
                tone={statusTone}
              />
              <HealthScore score={healthScore} />
              <div className="mt-1 rounded-2xl border border-emerald-500/10 bg-black/40 p-3 text-xs text-emerald-100/75 shadow-lg shadow-black/40 backdrop-blur-xl">
                <p className="font-semibold uppercase tracking-[0.2em] text-emerald-300/80">
                  Tips
                </p>
                <ul className="mt-2 space-y-1 list-disc list-inside">
                  <li>Keep soil moisture between 40–60% for most leafy greens.</li>
                  <li>
                    Maintain gentle air circulation to avoid fungal growth at high
                    humidity.
                  </li>
                  <li>
                    Use automated irrigation triggers when soil moisture stays dry
                    for multiple cycles.
                  </li>
                </ul>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  )
}

export default App
