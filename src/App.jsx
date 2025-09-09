import { useState } from "react"
function App() {
  const [color, setColor] = useState("orange")

  return (
    <div className="w-full h-screen" style={{ backgroundColor: color }}>
     <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
      <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-violet-400 px-3 py-2 rounded-3xl ">
        <button onClick={() => setColor("Red")} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor:"Red"}}>Red</button>
        <button onClick={() => setColor("Green")} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor:"Green"}}>Green</button>
        <button onClick={() => setColor("Yellow")} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor:"Yellow"}}>Yellow</button>
        <button onClick={() => setColor("Pink")} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor:"Pink"}}>Pink</button>
        <button onClick={() => setColor("Grey")} className="outline-none px-4 py-1 rounded-full text-white shadow-lg" style={{backgroundColor:""}}>Grey</button>

      </div>
     </div>
    </div>
  )
}

export default App
