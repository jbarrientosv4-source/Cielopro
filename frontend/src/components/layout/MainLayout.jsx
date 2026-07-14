import { Link } from "react-router-dom"
import Logo from "../branding/Logo"


function MainLayout({ children }) {

  return (

    <div className="app-layout">


      <aside className="sidebar">


        <Logo />


        <nav>

          <ul>


            <li>
              <Link to="/">
                Dashboard
              </Link>
            </li>


            <li>
              <Link to="/clientes">
                Clientes
              </Link>
            </li>


            <li>
              <Link to="/ventas">
                Ventas
              </Link>
            </li>


            <li>
              <Link to="/inventario">
                Inventario
              </Link>
            </li>


            <li>
              <Link to="/reportes">
                Reportes
              </Link>
            </li>


            <li>
              <Link to="/configuracion">
                Configuración
              </Link>
            </li>


          </ul>

        </nav>


      </aside>



      <div className="main-container">


        <header className="topbar">

          <h1>
            Panel Administrativo
          </h1>

        </header>



        <main className="content">

          {children}

        </main>


      </div>


    </div>

  )

}


export default MainLayout