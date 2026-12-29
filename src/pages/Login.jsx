import { useNavigate } from "react-router-dom";

function Login(){
    const navig = useNavigate();

    function handleForm(){
        navig("/about");
    }
    return(
        <>
        <h2>Login page</h2>
        <button onClick={handleForm}>Login</button>
        </>
    )
}

export default Login;