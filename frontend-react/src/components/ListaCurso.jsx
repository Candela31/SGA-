import { useEffect, useState } from "react"
const API_CURSO = "http://localhost:3000/curso"

export function ListaCurso({ actualizar,  onCursoCreada, onEditarCurso }) {
    const [curso, setCurso] = useState([])
    const [cargando, setCargando] = useState("")
    const [error, setError] = useState("")

    async function eliminarCurso(codigo) {
        const confirmar = window.confirm("¿Está seguro de que desea eliminar esta curso?")
        if (!confirmar) {
            return
        } 
        try {
            const respuesta = await fetch(`${API_CURSO}/${codigo}`,
                {
                    method: "DELETE"
                }
            )
           
            if (!respuesta.ok) {
                throw new Error(`No se pudo eliminar. Estado HTTP: ${respuesta.status}`)
            }
            onCursoCreada()
            alert("Materia eliminada con éxito!")
            
        } catch (error) {
            console.error("Error al eliminar:", error)
            alert(error.message || "No se pudo eliminar la materia")
        }
    }
    useEffect(() => {
        async function cargarCurso() {
            setCargando(true)
            setError("")
            try {
                const respuesta = await fetch(API_CURSO)

                if (!respuesta.ok) {
                    throw new Error("No se pudo obtener la lista", respuesta.status)
                }
                const datos = await respuesta.json()
                setCurso(datos)

            } catch (Err) {
                console.error("Error de conexión", Err)
                setError("No se pudo cargar la lista de materias") 
            } finally {
                setCargando(false)
            }
        }

        cargarCurso()
    }, [actualizar]
    )

    if (cargando) {
        return <p className="sga-status">Cargando curso...</p>
    }
    if (error) {
        return <p className="sga-status" role="alert">{error}
        </p>
    }
    
    return (
        <section className="sga-card sga-list">
            <h2>Curso</h2>
            {curso.length === 0 ? (<p>No hay curso registradas.</p>)
                : (
                    <ul className="sga-list__items">
                        {curso.map(curso => (
                            <li className="sga-list__item" key={curso.codigo}>
                                <div className="sga-list__student">
                                    {curso.codigo} - {curso.nombre} - {curso.descripcion} - {curso.duracion} 
                                </div>
                                <div className="sga-list__actions">
                                    <button type="button" onClick={() => onEditarCurso(curso)}>Editar</button>
                                    <button type="button" onClick={() => eliminarCurso(curso.codigo)}>Eliminar</button>
                                </div>
                            </li>)
                        )}
                    </ul>
                )}


        </section>

    )


}