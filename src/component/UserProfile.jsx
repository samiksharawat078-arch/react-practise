import { useContext } from "react";
import UserContext from "../context/UserContext";

function UseProfile(){
    const {user ,setUser} = useContext(UserContext);

    function changeCourse(){
       setUser({
         ...user,
        course:"MCA"
       })
    }
    return(
        <>
        <h2> {user.name} </h2>
        <p> {user.course} </p>

        <button onClick={changeCourse}>
            change course
        </button>
        </>
    );
}

export default UseProfile;