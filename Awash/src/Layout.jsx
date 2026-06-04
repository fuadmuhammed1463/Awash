import { Outlet } from "react-router-dom";
import NavBar from "./componenets/NavBar";
export default function Layout() {
  return <>
    <NavBar/>
    <Outlet/>
    <h1>Footer</h1>
  </>
}