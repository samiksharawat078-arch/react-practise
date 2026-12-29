import { Link, Outlet } from "react-router-dom";

function Dashboard(){
    return(
        <>
        <h2>Dashboard</h2>

        <Link to="profile"> Profile</Link>
        <Link to="setting">Setting</Link>

        <Outlet />
        </>
    );
}

export default Dashboard;