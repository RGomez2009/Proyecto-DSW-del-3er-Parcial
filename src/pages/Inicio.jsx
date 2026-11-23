import { useNavigate } from "react-router-dom"

function Inicio(){

    const navigate = useNavigate()
    return(
        <main>
            <div>
                <h2>Matematicas para todos</h2>
                <h1>CEDIFUNDE Conocimiento</h1>

                <button onClick={() => navigate("/buscador")} >Explora temas nuevos</button>
                <button onClick={() => navigate("/")} >Unete a la comunidad</button>
            </div>
            
        </main>
    )
}
export default Inicio
