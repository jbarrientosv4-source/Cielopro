function StatCard({ title, value, icon, onClick }) {

  return (
    <div 
      className="stat-card"
      onClick={onClick}
    >

      <div className="stat-icon">
        {icon}
      </div>

      <div>
        <h3>{title}</h3>

        <strong>
          {value}
        </strong>
      </div>

    </div>
  )
}

export default StatCard