import { useState } from "react";

function Modal_Editar({ visible, limpiarBorrar, color,actualizarColor})
{
    let [id,setId] = useState(color._id);
    let [r,setR] = useState(color.r);
    let [g,setG] = useState(color.g);
    let [b,setB] = useState(color.b);

    return(<>
        <div className={`modal-editar ${visible == true ? " modal-visible" : ""}`}>
          <div className="modal">
              <div className="color" style={ { backgroundColor : `rgb(${[r,g,b].join(",")})`}}></div>
              <input type="range" min="0" max="255" value={r} onChange={(evento) => { 
                setR(+evento.target.value);
              }}/>
              <input type="range" min="0" max="255" value={g} onChange={(evento) => { 
                setG(+evento.target.value);
              }}/>
              <input type="range" min="0" max="255" value={b} onChange={(evento) => { 
                setB(+evento.target.value);
              }}/>
              <button className="btn-editar" onClick={(evento) => {
                  actualizarColor({ _id: id, r, g, b });
                  fetch(`https://api-colores-63vv.onrender.com/actualizar/${id}`,{
                    method : "PATCH",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        objeto: {r,g,b}
                    })
                  })
                  .then(respuesta => {
                      if (respuesta.status == 204)
                        console.log("se cambio")
                      else
                        console.log("error al cambiar")
                    })
                limpiarBorrar();
              }}>Guardar</button>
              <button className="btn-editar" onClick={(evento) => {
                visible = false;
                limpiarBorrar();
              }}>Cancelar</button>
          </div>
      </div>
    </>)
}

export default Modal_Editar;