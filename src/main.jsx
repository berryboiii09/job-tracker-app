import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { JobProvider } from './context/JobContext.jsx'
import {AlertProvider} from "./components/Alerts.jsx";

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <AlertProvider>
            <JobProvider>
                <App />
            </JobProvider>
        </AlertProvider>
    </StrictMode>
)
