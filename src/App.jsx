import { Routes, Route } from "react-router-dom"
import Header from "./components/Header"
import Sidebar from "./components/Sidebar"
import Phase1 from "./components/phase1/Phase"
import Mainphase from "./components/phase2/Mainphase"

function App() {
  return (
    <div>
      <Header />
      <div className="flex">
        <Sidebar />
        <div className="flex-1 p-6">
          <Routes>
            <Route path="/" element={<Phase1 />} />
            <Route path="/dashboard" element={<Phase1 />} />
            <Route path="/events" element={<Mainphase />} />
          </Routes>
        </div>
      </div>
    </div>
  )
}

export default App