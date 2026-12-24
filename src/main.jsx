import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/bagel-fat-one/latin.css'
import '@fontsource/bagel-fat-one/latin-ext.css'
import '@fontsource-variable/instrument-sans'
import './estilo.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)

// A abertura já vem pronta no HTML e sai quando o jogo carrega: na primeira visita, depois da animação.
const abertura = document.getElementById('abertura')
if (abertura) {
  const sair = () => { abertura.classList.add('saindo'); setTimeout(() => abertura.remove(), 400) }
  let vista = false
  try { vista = !!sessionStorage.getItem('abertura'); sessionStorage.setItem('abertura', '1') } catch { /* sem armazenamento: mostra sempre */ }
  abertura.addEventListener('click', sair)
  setTimeout(sair, vista ? 0 : Math.max(0, 1900 - performance.now()))
}
