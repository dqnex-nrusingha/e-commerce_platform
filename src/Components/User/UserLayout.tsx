import { Outlet } from "react-router-dom"
import Header from "../Header/Heder"
import Footer from "../Footer/Footer"

const UserLayout = () => {
  return (
    <>
        <Header/>
        <div className="h-24.5"/>
        <Outlet/>
        <Footer/>
    </>
  )
}

export default UserLayout