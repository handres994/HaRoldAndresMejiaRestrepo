import { createRoot } from 'react-dom/client'
import './index.css'
import ComponenteUno from '../src/components/CompenenteUno.jsx'
import ComponenteDos from '../src/components/ComponenteDos.jsx'


createRoot(document.getElementById('root')).render(
  <div className='app'>
    <ComponenteUno />
    <ComponenteDos />
  </div>,
)
