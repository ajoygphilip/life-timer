import { intervalToDuration } from "date-fns"
import React, { useEffect, useState } from "react"

import { Storage } from "@plasmohq/storage"

const storage = new Storage()

export default function NewTab() {
  const [now, setNow] = useState(Date.now())
  const [birthDate, setBirthDate] = useState<Date | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadDob = async () => {
      try {
        const dob = await storage.get<string>("dob")

        if (dob) {
          setBirthDate(new Date(dob))
        }
      } finally {
        setLoading(false)
      }
    }

    loadDob()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now())
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  if (loading) {
    return null
  }

  if (!birthDate) {
    return (
      <div
        style={{
          background: "#000",
          color: "#fff",
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontFamily: "JetBrains Mono, monospace",
          letterSpacing: "2px"
        }}>
        SET YOUR DATE OF BIRTH IN THE EXTENSION POPUP
      </div>
    )
  }

  const diffMs = now - birthDate.getTime()

  const totalSeconds = Math.floor(diffMs / 1000)
  const totalDays = Math.floor(totalSeconds / 86400)
  const totalMinutes = Math.floor(totalSeconds / 60)
  const totalHours = Math.floor(totalMinutes / 60)
  const totalWeeks = Math.floor(totalDays / 7)
  const totalMonths = Math.floor(totalDays / 30.4375)
  const totalYears = Math.floor(totalDays / 365.25)

  const age = intervalToDuration({
    start: birthDate,
    end: new Date(now)
  })

  const assumedLifespanYears = 80

  const lifeProgress = Math.min(
    (totalDays / (assumedLifespanYears * 365.25)) * 100,
    100
  )

  const format = (n: number) => n.toLocaleString()

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&display=swap');

        * {
          box-sizing: border-box;
        }

        html,
        body {
          margin: 0;
          padding: 0;
        }
          .totals {
  margin-top: 40px;

  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px 24px;

  max-width: 900px;

  font-size: 14px;
  letter-spacing: 2px;

  opacity: 0.6;
}

.totals div {
  white-space: nowrap;
}

        .page {
          background: #000;
          color: #fff;

          min-height: 100vh;

          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;

          font-family: "JetBrains Mono", monospace;

          position: relative;
          overflow: hidden;

          padding: 48px;
        }

        .scanlines {
          position: fixed;
          inset: 0;

          pointer-events: none;

          background: repeating-linear-gradient(
            to bottom,
            rgba(255,255,255,0.02) 0px,
            rgba(255,255,255,0.02) 1px,
            transparent 2px,
            transparent 4px
          );
        }

        .ageLine {
          font-size: 20px;
          letter-spacing: 4px;
          opacity: 0.75;
          text-align: center;
        }

        .separator {
          width: 500px;
          max-width: 80vw;

          height: 1px;

          margin: 32px 0;

          background: rgba(255,255,255,0.15);
        }

        .heroNumber {
          font-size: clamp(90px, 12vw, 220px);

          font-weight: 700;

          line-height: 1;

          text-align: center;

          text-shadow:
            0 0 12px rgba(255,255,255,0.15),
            0 0 40px rgba(255,255,255,0.05);
        }

        .heroLabel {
          margin-top: 16px;

          font-size: 14px;

          letter-spacing: 8px;

          opacity: 0.5;
        }

        .progressPercent {
          margin-top: 8px;

          font-size: 48px;

          font-weight: 700;
        }

        .progressText {
          margin-top: 8px;

          font-size: 12px;

          letter-spacing: 4px;

          opacity: 0.5;
        }

        .progressBar {
          width: 500px;
          max-width: 80vw;

          height: 3px;

          margin-top: 24px;

          background: rgba(255,255,255,0.1);
        }

        .progressFill {
          height: 100%;

          background: white;

          box-shadow:
            0 0 10px rgba(255,255,255,0.4);
        }

        @media (max-width: 768px) {
          .ageLine {
            font-size: 15px;
          }

          .heroNumber {
            font-size: 72px;
          }

          .progressPercent {
            font-size: 36px;
          }
        }
      `}</style>

      <div className="page">
        <div className="scanlines" />

        <div className="ageLine">
          {age.years ?? 0}Y {age.months ?? 0}M {age.days ?? 0}D {age.hours ?? 0}
          H {age.minutes ?? 0}M {age.seconds ?? 0}S
        </div>

        <div className="separator" />

        <div className="heroNumber">{format(totalSeconds)}</div>

        <div className="heroLabel">SECONDS</div>

        <div className="totals">
          <div>{format(totalYears)} YEARS</div>
          <div>{format(totalMonths)} MONTHS</div>
          <div>{format(totalWeeks)} WEEKS</div>
          <div>{format(totalDays)} DAYS</div>
          <div>{format(totalHours)} HOURS</div>
          <div>{format(totalMinutes)} MINUTES</div>
        </div>
      </div>
    </>
  )
}
