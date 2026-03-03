import { useState } from "react";

function Formulario({crearColor})
{
    let [texto, setTexto] = useState("");
    let [error, setError] = useState("");
    let validacion = true;

    return(<>
              <form onSubmit={(evento) => {
                evento.preventDefault();
                    if (/^([\d]{1,3},){2}[\d]{1,3}$/.test(texto))
                    {
                        let [r,g,b] = texto.split(",");
                        [r,g,b].forEach(n => {
                            if (n > 255)
                                validacion = false;
                        })

                        if (validacion)
                        {
                            return fetch("https://api-colores-63vv.onrender.com/nuevo", {
                                method: "POST",
                                body: JSON.stringify({r,g,b}),
                                headers : {
                                    "Content-type" : "application/json"
                                }
                            })
                            .then(respuesta => respuesta.json())
                            .then(({id,error}) => {
                                if(!error)
                                {
                                    crearColor({_id: id, r, g, b});
                                    return setTexto("");
                                }
                                setError("Los numeros estan mal");
                                console.log(error);
                            })
                        }   
                        /*crearColor({_id : Math.floor(Math.random() * 10000),r : r, g : g, b : b });
                            setTexto("");
                        }else
                            setError("Los numeros estan mal");*/

                    }else
                        setError("Esta mal la validacion");
              }}>
                  <input type="text" placeholder="rrr,ggg,bbb" onChange={(evento) => {
                    setTexto(evento.target.value);
                    setError("");
                  }}/>
                  <p className={`error ${error == "" ? "" : " visible"}`}>{error}</p>
                  <input type="submit" value="crear color" />
              </form>
    </>)
}

export default Formulario;