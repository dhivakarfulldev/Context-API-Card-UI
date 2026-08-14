import { useContext } from "react"
import Context from "./Context"


const Button = () => {
   const {count , setcount} =  useContext(Context)

   function handleClick(){
     setcount(count + 1);
   }
  return (
    <button className="btn" onClick={handleClick}>Btn1</button>
  )
}

export default Button