function Modal_Borrar({ eliminarColor, visible, _id, limpiarBorrar})
{
    return(<>
        <div className={`modal-borrar ${visible == true ? " modal-visible" : ""} `}>
          <div className="modal">
              <button className="btn-borrar" onClick={(evento) => {
                eliminarColor(_id);
                fetch(`https://api-colores-63vv.onrender.com/borrar/${_id}`, {
                  method: "DELETE"
                }).then(respuesta => {
                  if (respuesta.status == 204)
                    console.log("se elimino");
                  else
                    console.log("error");
                })
                limpiarBorrar();                
              }}>Borrar</button>
              <button className="btn-borrar" onClick={(evento) => {
                evento.preventDefault();
                limpiarBorrar();
              }}>Cancelar</button>
          </div>
      </div>
    </>)
}

export default Modal_Borrar;