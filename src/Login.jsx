import { useState } from "react";

function Login()
{
    let [nombre,setNombre] = useState();
    let [password,setPassword] = useState();
        

    return(<>
        <form onSubmit={(evento) => {
            evento.preventDefault();
            fetch("https://api-colores-63vv.onrender.com/crearUsuario",
                {
                    method: "POST",
                    headers: {
                        "Content-type" : "application/json"
                    },
                    body: JSON.stringify({nombre,password})
                }
            ).then(respuesta => respuesta.json())
            .then(respuesta => console.log(respuesta));
        }}>
            <input type="text" placeholder="Nombre de usuario" onChange={(evento) => setNombre(evento.target.value)}/>
            <input type="password" placeholder="Nombre de usuario" onChange={(evento) => setPassword(evento.target.value)}/>
            <input type="submit" />
        </form>
    </>)
}

export default Login;
