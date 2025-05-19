import { Header } from "./Header"
import { Footer } from "./Footer"
import { Outlet } from "react-router-dom"

export const LayoutUser = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow px-[16px] py-2">
        <Outlet />
      </main>
      <Footer />
      <div className="lumiere hidden md:block absolute top-[50%] right-10 transform translate-x-[80%]"></div>
<div className="lumiere hidden md:block absolute top-0 left-40 transform translate-y-[-50%]"></div>
<div className="lumiere hidden md:block absolute top-[80%] left-0 transform translate-x-[-70%]"></div>

     
     
    </div>
  )
}
//             