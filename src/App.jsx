import './App.css'
import Header from './components/Header.jsx'
import Dashboard from './pages/Dashboard.jsx'
import AddJob from './pages/AddJob.jsx'
import Settings from "./pages/Settings.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import JobDetails from "./pages/JobDetails.jsx";
import EditJob from "./pages/EditJob.jsx";

export default function App() {

  return (
      <BrowserRouter>
        <Header/>
          <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/add" element={<AddJob />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/job/:id" element={<JobDetails />} />
              <Route path="/edit/:id" element={<EditJob />} />
          </Routes>
      </BrowserRouter>

  )
}
