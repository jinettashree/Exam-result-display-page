import {  useRef } from "react"

import {useNavigate} from "react-router-dom"
import "./Spacing.css"

const RollNumber = () => { 

    const navigate= useNavigate();

    const ref = useRef(null);

    const handleSubmit = () =>{
     
        if(!ref.current.value){
            alert("Enter your Roll Number");
            return;
        }
        navigate("/" + ref.current.value)
    }

    return(
        <>
        <div>
            <input
            type="number"
            placeholder="Enter your Roll No."
            ref={ref}
            className="input-box align-mark-input"
            />
        </div>
        
        <button 
        type="button"
        onClick={handleSubmit}>
            Submit
        </button>

        </>
    )
}

export default RollNumber 