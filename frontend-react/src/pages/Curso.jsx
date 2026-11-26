import { ListaCurso } from "../components/ListaCurso"
import { FormularioC } from "../components/FormularioC"
import { useState} from "react"
import { useAuth } from "../context/useAuth"

export default function Curso() {
    const [actualizar, setActualizar] = useState(0)
    const { usuario } = useAuth()
   

    const [cursoEditar, setCursoEditar] = useState(null)
    function cursoCreada() {

        setActualizar(valor => valor + 1)
        setCursoEditar(null)
        if (cursoEditar) {
        alert("Curso actualizada con éxito")
        }
    }


    function seleccionarCurso(curso) {
        setCursoEditar(curso)
    }

    return (
        <main>
             {usuario?.rol === "admin" && (
                        <FormularioC key={cursoEditar?.codigo ?? "nuevo"}
                            onCursoCreada={cursoCreada}
                            cursoEditar={cursoEditar}
                            onCancelar={() => setCursoEditar(null)} />
                        )}


            <ListaCurso actualizar={actualizar}
                onCursoCreada={cursoCreada}
                onEditarCurso={seleccionarCurso} />
        </main>
    )
}