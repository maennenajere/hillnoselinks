import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import MaintenancePage from './components/MaintenancePage.jsx'
import NotFound from './components/NotFound.jsx'
import './index.css'
import './i18n'
import App from './App.jsx'

const isMaintenanceMode = false
const isHomePage = ['/', '/index.html'].includes(window.location.pathname)

createRoot(document.getElementById('root')).render(
    <StrictMode>
        {isMaintenanceMode ? <MaintenancePage /> : isHomePage ? <App /> : <NotFound />}
    </StrictMode>
)