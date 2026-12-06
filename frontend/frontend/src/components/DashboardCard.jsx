

function DashboardCard({ title, count, description }){
  return (
     <div className="dashboard-card">
            <h3>{title}</h3>

            <h1>{count}</h1>

            <p>{description}</p>
        </div>
  )
}

export default DashboardCard
