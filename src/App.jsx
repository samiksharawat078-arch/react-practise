import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Student from "./pages/Student";
import Login from "./pages/Login";
import NotFound from "./pages/NotFoundPage";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Setting from "./pages/Setting";
import UseProfile from "./component/UserProfile";
import UserContext from "./context/UserContext";
import { useState } from "react";
import UserCourse from "./component/UserCourse";
import ValidForm from "./component/ValidForm";
import TaskManager from "./component/TaskManager";
import RemoteTodos from "./component/remoteTodo";
import StudentCard from "./component/StudentCard";
import { useCallback } from "react";
import ActionButton from "./component/actionButton";
import { lazy, Suspense } from "react";
const About = lazy(() => import("./pages/About"));

function App() {

  const [count, setCount] = useState(0);

  const showMessage = useCallback(() => {
    console.log("hello, samiksha ");
  }, []);

  const [user, setUser] = useState({
    name: " samiksha",
    course: "BCA"
  });
  return (
    <BrowserRouter>
      <h1>Router Practice</h1>

      <nav>
        <Link to="/">Home</Link>{" | "}
        <Link to="/about">About</Link>{" | "}
        <Link to="/Student/101">Student 101</Link>{" | "}
        <Link to="/login">Login</Link>{" | "}
        <Link to="/dashboard">Dashboard</Link>
      </nav>


      <Suspense>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/Student/:id" element={<Student />} />
          <Route path="/login" element={<Login />} />

          <Route path="/dashboard" element={<Dashboard />} >
            <Route path="profile" element={<Profile />} />
            <Route path="setting" element={<Setting />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>


      <UserContext.Provider value={{ user, setUser }}>
        <UseProfile />
        <UserCourse />
      </UserContext.Provider>

      <ValidForm />

      <TaskManager />
      <h2>remote todo list:</h2>
      <RemoteTodos />

      < StudentCard name="samiksha" course="bca" />

      <button onClick={() => setCount(count + 1)}>count: {count}</button>
      <ActionButton onAction={showMessage} />


    </BrowserRouter>
  );
}

export default App;