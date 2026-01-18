import { useNavigate, useParams } from "react-router-dom"

import { Data } from "./Data";

import "./Spacing.css"

const MarkDetails = () => {
    const params = useParams();
    const navigate=useNavigate();


    const studentData = Data[params.rollNumber];

    if(!studentData){
        return(
            <div>
                <h2>No results found for Roll Number {params.rollNumber}</h2>
                <button onClick={() => navigate("/")}> Back </button>
            </div>
        )
    }
return(
<>

    <button onClick={() => navigate("/")}
        className="back-button-container">
        Back
    </button>

    <h2>
        Mark Details
    </h2>

    <p> <b>Roll Number:</b> {params.rollNumber}</p>
    <p> <b>Student Name:</b> {studentData.name}</p>

    <table border="1" cellPadding="10">

        <thead>
            <tr>
                <th>Subject</th>
                <th>Marks</th>
            </tr>
        </thead>

        <tbody>
            {Object.entries(studentData.marks).map(([subject, mark]) => (
                <tr key = {subject}>
                    <td>{subject}</td>
                    <td>{mark}</td>
                </tr>
            ))}
        </tbody>

    </table>

    
</>
)
}

export default MarkDetails