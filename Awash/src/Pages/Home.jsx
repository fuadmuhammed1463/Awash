import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  function handleLogin() {
    navigate("/Courses");
  }
  return <>
    <h1>This is Home Page</h1>
    <button onClick={()=>handleLogin()}>Login</button>
  </>
}