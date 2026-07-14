import { useNavigate } from "react-router-dom"
import StatCard from "../components/dashboard/StatCard"


function Home() {

  const navigate = useNavigate()


  const abrirModulo = (ruta) => {

    navigate(ruta)

  }


  return (

    <div>

      <h1>
        Dashboard CieloPro
      </h1>


      <div className="dashboard-grid">


        <StatCard
          title="Ventas del día"
          value="$0"
          icon="💰"
          onClick={() => abrirModulo("/ventas")}
        />


        <StatCard
          title="Clientes"
          value="0"
          icon="👥"
          onClick={() => abrirModulo("/clientes")}
        />


        <StatCard
          title="Productos"
          value="0"
          icon="📦"
          onClick={() => abrirModulo("/inventario")}
        />


        <StatCard
          title="Ingresos"
          value="$0"
          icon="📊"
          onClick={() => abrirModulo("/reportes")}
        />


      </div>

    </div>

  )

}


export default Home