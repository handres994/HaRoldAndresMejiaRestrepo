import ComponenteTres from './ComponenteTres.jsx'
import './ComponenteUno.css'

export default function ComponenteUno() {
    return (
        <div className='componenteUno'>
            <h1>Componente Uno</h1>
            <div className='contenedorTres'>
                <ComponenteTres />
                <ComponenteTres />
                <ComponenteTres />
            </div>
        </div>
    )
}