import Registro from "../pages/Registro"
import { Routes, Route } from "react-router-dom"
import Home from "../pages/Home"
import Ventas from "../pages/Ventas"
import Clientes from "../pages/Clientes"
import Inventario from "../pages/Inventario"
import Reportes from "../pages/Reportes"


function AppRoutes() {

  return (

    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/ventas" element={<Ventas />} />

      <Route path="/clientes" element={<Clientes />} />

      <Route path="/inventario" element={<Inventario />} />

      <Route path="/reportes" element={<Reportes />} />

      <Route  path="/registro"  element={<Registro />} />

    </Routes>

  )

}


export default AppRoutes