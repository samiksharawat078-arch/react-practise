import { useParams } from "react-router-dom";

function Student(){
    const {id} = useParams();

    return <h2>Student Id : {id}</h2> 
}

export default Student;