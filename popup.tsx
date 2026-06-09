import { useEffect, useState } from "react"

import { Storage } from "@plasmohq/storage"

const storage = new Storage()

export default function Popup() {
  const [dob, setDob] = useState("")
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    const load = async () => {
      const storedDob = await storage.get<string>("dob")

      if (storedDob) {
        setDob(storedDob)
      }
    }

    load()
  }, [])

  const save = async () => {
    await storage.set("dob", dob)

    setSaved(true)

    setTimeout(() => {
      setSaved(false)
    }, 2000)
  }

  return (
    <div className="popup">
      <div className="title">LIFE COUNTER</div>

      <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} />

      <button onClick={save}>SAVE</button>

      {saved && <div>SAVED</div>}
    </div>
  )
}
