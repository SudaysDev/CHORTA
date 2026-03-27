import React ,{useRef} from 'react'
import { Link, Outlet } from 'react-router'
const Layout = () => {
    let inpRef = useRef(null)
  return (
    <div>

      <nav className='flex gap-[10px]'>
        <button className='rounded-[10px] p-[10px] text-white bg-black text-[18px]' onClick={()=> inpRef.current.type = "checkbox"}>Change</button>
        <input type="text" placeholder='Search'  className='border p-[10px] rounded-[10px]' ref={inpRef}/>
        <Link to={'/info'}>Info</Link>
        <Link to={"/"}>Home</Link>
      </nav>
      <br />
      <br />
      <br />
      <div className="alled flex gap-[30px] ">
        <div className="leftside">

        </div>
        <div className="rightSide">
            <Outlet/>
        </div>
      </div>
    </div>
  )
}

export default Layout
