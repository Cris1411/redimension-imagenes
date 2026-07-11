import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'
import './index.css'
import App from './App.tsx'

registerSW({
  onNeedRefresh() {
    if (confirm('Hay una actualización disponible. ¿Quieres recargar la app?')) {
      window.location.reload()
    }
  },
  onOfflineReady() {
    console.info('La app está lista para usarse sin conexión.')
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
