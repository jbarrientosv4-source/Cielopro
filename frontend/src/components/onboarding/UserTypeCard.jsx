function UserTypeCard({ icon, title, description, onClick }) {

  return (

    <div
      className="user-type-card"
      onClick={onClick}
    >

      <div className="user-icon">
        {icon}
      </div>

      <h2>
        {title}
      </h2>

      <p>
        {description}
      </p>

    </div>

  )

}

export default UserTypeCard