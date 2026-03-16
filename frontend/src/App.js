import './App.css';
import { useEffect, useState} from 'react';
function App() {
  
  const [logueado,setLogueado]=useState(false)
  const [ventana,setVentana]=useState(false)

  const [usuario,setUsuario]=useState("")
  const [genero,setGenero]=useState("avatar.png")
  const [comentar,setcomentar]=useState("")
  
  const [post,setPost]=useState([])
  const [descripcion,setDescripcion]=useState("")

useEffect(()=>{
const obtenerUsuarios= async()=>{
  try{
    const respuesta = await fetch("http://localhost:1234/obtener")
    const data = await respuesta.json()
    setPost(data)
  }catch(err){
    console.error("error al obtener usuarios: ",err)
  }}
obtenerUsuarios()
}, []);

const nuevoComentario = async ()=>{
if(!logueado || !usuario || !comentar.trim()){return alert("registrese")}
const nuevoPost={
  nombre:usuario,
  comentario:comentar,
  creado:new Date().toISOString(),
  genero:genero
};try{
  const respuesta = await fetch ("http://localhost:1234/agregar",{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },body:JSON.stringify(nuevoPost)
  })
  if(respuesta.ok){
    const data = await respuesta.json();
    setPost(prev=>[data,...prev])
    setcomentar("")
  }else{
    console.error("error al enviar el comentario")
  }
}catch(err){console.error("error en la solicitud de post",err)}
}

const eliminarComentario =async (id)=>{
  const confirmar =window.confirm("estas seguro que quieres eliminarlo")
  try{
    const respuesta = await fetch(`http://localhost:1234/eliminar/${id}`,{method:"DELETE"})
  
  if(respuesta.ok){
    setPost(prev=>prev.filter(post=>post._id !== id))
  }else{
    console.error("error al eliminar el comentario")
  }
}catch(err){console.error("error en la solicitud DELETE",err)}
}

const actualizarComentario = async (id, nuevoTexto) => {
  try {
    const respuesta = await fetch(`http://localhost:1234/actualizar/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ comentario: nuevoTexto })
    });

    if (respuesta.ok) {
      const data = await respuesta.json();
      setPost(prev =>
        prev.map(post =>
          post._id === id ? { ...post, comentario: data.actualizado.comentario } : post
        )
      );
    } else {
      console.error("error al actualizar comentario");
    }
  } catch (err) {
    console.error("error en la solicitud PUT:", err);
  }
};

  return (<>
    <header className='conteiner-sesion'>
      <h1 className='titulo'>red social</h1>
      <button onClick={()=>{
        if(logueado){
          setLogueado(false)
          setUsuario("")
          setGenero("avatar.png")
        }else{
          setVentana(true)
          setLogueado(true)
        }
      }} className='estado-sesion'>{logueado?"cerrar sesion":"iniciar sesion"}</button>
    </header>

    <main>
{ ventana && <>
  <div className='overlay'></div>
  <div className='conteiner-sesion-modal'>
    <h2 className='modal-titulo'>iniciar sesion</h2>
    <input required className='modal-nombre' onChange={(e)=>setUsuario(e.target.value)} placeholder='nombre' maxLength={15}/>
    <input required className='modal-nombre' onChange={(e)=>setDescripcion(e.target.value)} placeholder='descripcion breve' maxLength={50}/>
    <select required className='modal-genero' onChange={(e)=>setGenero(e.target.value)}>
      <option>selecciones su genero</option>
      <option value={"hombre.png"}>hombre</option>
      <option value={"mujer.png"}>mujer</option>
    </select>
    <div>
      <button onClick={()=>{setVentana(false);setLogueado(true)}} className='modal-iniciar'>inciar sesion</button>
      <button onClick={()=>{setVentana(false)}} className='modal-cerrar'>x</button>
    </div>
  </div>
</>}
      <section className='conteiner-usuario'>
        <img src={genero} className='usuario'/>
        <p className='nombre-usuario'>{usuario}</p>
        <h2 className='descripcion-usuario'>descripcion</h2>
        <p className='descripcion-usuario'>{descripcion}</p>
      </section>
      <div className='conteiner-comentarios'>
        <div className='publicar'>
          <input value={comentar} onChange={(e)=>setcomentar(e.target.value)} placeholder='comentar ....' className='comentar'/>
          <button  onClick={nuevoComentario} className='enviar-comentario'>enviar</button>
        </div>
      {post.map((posts)=>(
        <div className='posts-usuarios' key={posts._id}>
          <div className='post' >
            <section>
              <img className='post-imagen' src={posts.img || "avatar.png"}/>
              <p className='post-usuario'>{posts.nombre}</p>
              <p className='post-creado'>{posts.creado.slice(0,10)}</p>
            </section>
          <p className='post-comentario'>{posts.comentario}</p>
            <ul className='post-conteiner-botones'>
              {logueado && posts.nombre===usuario &&(
              <button onClick={()=>eliminarComentario(posts._id)} className='post-btn'>🗑️</button>
              )}

              {logueado && posts.nombre === usuario &&(
                <button onClick={()=>{
                  const nuevoTexto =prompt("editar comentario: ",posts.comentario);
                  if(nuevoTexto){
                    actualizarComentario(posts._id,nuevoTexto)
                  }
                }} className='post-btn'>✏️</button>
              )}
            </ul>
        </div> 
        </div>
        ))}
      </div>
    </main>

    <footer className='footer'>
      <p className='creado'>creado 27/1</p>
    </footer>
    </>
  );
}

export default App;
