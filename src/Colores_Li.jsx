import { useState } from 'react';
import Modal_Borrar from './Modal_Borrar';
import Modal_Editar from './Modal_Editar';

function Colores_Li({id,r,g,b,eliminarColor,actualizarColor})
{
    let [visibleBorrar,setVisibleBorrar] = useState(false);
    let [visibleEditar,setVisibleEditar] = useState(false);

    function limpiarBorrar()
    {
        setVisibleEditar(false);
        setVisibleBorrar(false);
    }

    return(<>
            <li style={{ backgroundColor : `rgb(${[r,g,b].join(",")})` }}>
                <span>{ [r,g,b].join(",") }</span>
                <button onClick={(evento) => {
                    evento.stopPropagation();
                    setVisibleEditar(true);
                }}>Editar</button>
                <button onClick={(evento) => {
                    evento.stopPropagation();
                    setVisibleBorrar(true);
                }}>Borrar</button>
            </li>
            <Modal_Borrar eliminarColor={eliminarColor} visible={visibleBorrar} _id={id} limpiarBorrar={limpiarBorrar} />
            <Modal_Editar visible={visibleEditar} limpiarBorrar={limpiarBorrar} color={{_id : id, r : r,g : g, b : b}} actualizarColor={actualizarColor}/>
        </>)
}

export default Colores_Li;