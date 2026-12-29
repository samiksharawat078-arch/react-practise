import { useContext } from "react";
import UserContext from "../context/UserContext";

function UserCourse() {
  const { user } = useContext(UserContext);

  return <p>Current course: {user.course}</p>;
}

export default UserCourse;