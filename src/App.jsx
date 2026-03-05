import { useState,useEffect } from 'react';
import Colores_Li from './Colores_Li';
import Formulario from './Formulario';
import Login from './Login';

function App() {
  let [colores, setColores] = useState([]);

  useEffect(() => {
    fetch("https://api-colores-63vv.onrender.com/colores")
    .then(respuesta => respuesta.json())
    .then(colores => setColores(colores));
  },[]);

  function crearColor(color)
  {
    setColores([...colores,color]);
  }

  function actualizarColor(colorCambio)
  {
    setColores(colores.map(color => {
      if (colorCambio._id == color._id)
        return (colorCambio);
      return (color);
    }))
  }

  function eliminarColor(_id)
  {
    setColores(colores.filter(color => color._id != _id));
  }

  return (<>
      <Login />
      <Formulario crearColor={crearColor}/>
      <ul>
        {
          colores.length == 0 ? 
          <li style={{color : "black"}}>No hay colores</li> :
          colores.map(({_id,r,g,b}) => <Colores_Li key={_id} id={_id} r={r} g={g} b={b} eliminarColor={eliminarColor} actualizarColor={actualizarColor}/>)
        }
      </ul>
      
    </>)
}

export default App;
