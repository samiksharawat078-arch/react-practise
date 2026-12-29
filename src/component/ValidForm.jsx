import { useState } from "react";

function ValidForm() {
    const [name, setName] = useState("");
    const [error, setError] = useState("");
    const [submitted, setSubmit] = useState(false);
    const [email, setEmail] = useState("")
    const [password , setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    function handleform(event) {
        event.preventDefault();

        if (name.trim() === "") {
            setError("name is required");
            setSubmit(false);
            return;
        }

        if (!email.includes("@")) {
            setError("email is required");
            setSubmit(false);
            return
        }

        if(!password.length >6){
            setError("Password must contain at least 6 characters");
            setSubmit(false);
            return;
        }

        if(password !== confirmPassword){
            setError("password do not match");
            setSubmit(false);
            return;
        }
        setError("");
        setSubmit(true);

    }

    return (
        <>
            <form onSubmit={handleform}>
                <input value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="enter your name"
                />

                <input value={email} type="email"
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="enter your Email"
                />

                <input type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="enter the password"
                />

                <input type="password"
                value={confirmPassword}
                onChange={(event)=> setConfirmPassword(event.target.value)}
                placeholder="confirm password"
                />

                <button type="submit">submit</button>

            </form>

            {error && <p>{error}</p>}
            {submitted && 
            <div> 
                <p> Name: {name} </p>
                <p>Email: {email}</p> 
                <p>Form subitted successfully!!</p>     
            </div>
            }
        </>
    )
}

export default ValidForm;

