import Alumnos from "./pages/Alumnos"
import {FAQ} from "./pages/FAQ"
import {Routes, Route} from "react-router-dom"
import LayoutPpal from "./layouts/LayoutPpay"
import Inicio from "./pages/Inicio"
import Docentes from "./pages/Docentes"
import Login from "./pages/Login"
import Materia from "./pages/Materia"
import RutaProtegida from "./components/RutaProtegida"  
import Curso from "./pages/Curso"


function App()
{

return (
   <Routes>
    <Route path="/login" element={<Login />} />
     <Route element={<RutaProtegida />}>
       <Route path="/" element={<LayoutPpal />}>
          <Route index element={<Inicio />} />
          <Route path="alumnos" element={<Alumnos />} />
          <Route path="docentes" element={<Docentes />} />
          <Route path="materias" element={<Materia />} />
          <Route path="curso" element={<Curso />} />
          <Route path="ayuda" element={<FAQ />} />
          </Route>
      </Route>
    </Routes>
  )
}
export default App