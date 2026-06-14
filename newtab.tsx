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
  const totalMinutes = Math.floor(totalSeconds / 60)
  const totalHours = Math.floor(totalMinutes / 60)
  const totalDays = Math.floor(totalHours / 24)
  const totalWeeks = Math.floor(totalDays / 7)
  const totalMonths = Math.floor(totalDays / 30.4375)
  const totalYears = Math.floor(totalDays / 365.25)

  const age = intervalToDuration({
    start: birthDate,
    end: new Date(now)
  })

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
          background: #000;
          overflow: hidden;
        }

        body {
          font-family: "JetBrains Mono", monospace;
        }

        .page {
          height: 100vh;
          background: #000;
          color: #fff;
          display: flex;
          flex-direction: column;
          position: relative;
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

        .mainSection {
          flex: 0 0 80%;

          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;

          padding: 40px;
        }

        .ageGrid {
          display: grid;
          grid-template-columns: repeat(3, auto);
          gap: 48px 96px;
          align-items: end;
        }

        .metric {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .value {
          font-size: clamp(64px, 7vw, 120px);
          font-weight: 700;
          line-height: 1;

          text-shadow:
            0 0 12px rgba(255,255,255,0.15),
            0 0 40px rgba(255,255,255,0.05);
        }

        .label {
          margin-top: 10px;
          font-size: 12px;
          letter-spacing: 4px;
          opacity: 0.45;
        }

        .aggregateSection {
          flex: 0 0 20%;

          border-top: 1px solid rgba(255,255,255,0.12);

          display: flex;
          flex-wrap: wrap;

          justify-content: center;
          align-content: center;

          gap: 16px 40px;

          padding: 24px;

          font-size: 13px;
          letter-spacing: 2px;
          opacity: 0.55;
        }

        .aggregateItem {
          white-space: nowrap;
        }

        @media (max-width: 900px) {
          .ageGrid {
            grid-template-columns: repeat(2, auto);
            gap: 32px 48px;
          }

          .value {
            font-size: 48px;
          }
        }
      `}</style>

      <div className="page">
        <div className="scanlines" />

        <div className="mainSection">
          <div className="ageGrid">
            <div className="metric">
              <div className="value">{age.years ?? 0}</div>
              <div className="label">YEARS</div>
            </div>

            <div className="metric">
              <div className="value">{age.months ?? 0}</div>
              <div className="label">MONTHS</div>
            </div>

            <div className="metric">
              <div className="value">{age.days ?? 0}</div>
              <div className="label">DAYS</div>
            </div>

            <div className="metric">
              <div className="value">{age.hours ?? 0}</div>
              <div className="label">HOURS</div>
            </div>

            <div className="metric">
              <div className="value">{age.minutes ?? 0}</div>
              <div className="label">MINUTES</div>
            </div>

            <div className="metric">
              <div className="value">{age.seconds ?? 0}</div>
              <div className="label">SECONDS</div>
            </div>
          </div>
        </div>

        <div className="aggregateSection">
          <div className="aggregateItem">{format(totalYears)} YEARS</div>

          <div className="aggregateItem">{format(totalMonths)} MONTHS</div>

          <div className="aggregateItem">{format(totalWeeks)} WEEKS</div>

          <div className="aggregateItem">{format(totalDays)} DAYS</div>

          <div className="aggregateItem">{format(totalHours)} HOURS</div>

          <div className="aggregateItem">{format(totalMinutes)} MINUTES</div>
        </div>
      </div>
    </>
  )
}
