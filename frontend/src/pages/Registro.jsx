import Logo from "../components/branding/Logo"
import UserTypeCard from "../components/onboarding/UserTypeCard.jsx"
function Registro() {

  return (

    <div className="register-page">

      <div className="register-card">

        <Logo />

        <h1>
          Bienvenido a CieloPro
        </h1>

        <p>
          ¿Cómo deseas comenzar?
        </p>

        <UserTypeCard
          icon="🛠"
          title="Quiero hacer crecer mi trabajo"
          description="Soy un profesional independiente"
        />

        <UserTypeCard
          icon="🏢"
          title="Quiero hacer crecer mi empresa"
          description="Tengo un negocio o un equipo"
        />

        <UserTypeCard
          icon="🤝"
          title="Necesito un servicio"
          description="Busco un profesional"
        />

      </div>

    </div>

  )

}

export default Registro