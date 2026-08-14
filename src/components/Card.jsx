import Button from "./Button"


const Card = ({name , email}) => {
  return (
    <>
    <div className="card">
        <div className="card-content">
            <h3 className="name">{name}</h3>
            <p className="email">{email}</p>
        </div>
        <div className="btn-content">
            <Button />
        </div>
    </div>
    </>
  )
}

export default Card