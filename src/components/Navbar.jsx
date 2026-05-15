const Navbar = ()=>{
    const hanleNabr =(val)=>{
alert(val)
    }
    return (
        <nav className="bg-red-300 text-white lg:py-2 px-2 flex lg:flex-row flex-col justify-between item-center">
            <div className="lg:py-0 py-3">
                    logo here

            </div>
            <div className="flex lg:flex-row flex-col gap-4">
                <button className="bg-blue-600 px-2 py-2 rounded shadow-xl  shadow-xl/30 hover:bg-blue-900" onClick={()=>hanleNabr("Home")}>Home</button>
                <button className="bg-blue-600 px-2 py-2 rounded shadow-xl shadow-xl/30 hover:bg-blue-900" onClick={()=>hanleNabr("About")}>About</button>
                <button className="bg-blue-600 px-2 py-2 rounded shadow-xl shadow-xl/30 hover:bg-blue-900" onClick={()=>hanleNabr("Contact")}>Contact Us</button>
                <button className="bg-blue-600 px-2 py-2 rounded shadow-xl shadow-xl/30 " onClick={()=>hanleNabr("Profile")}>Profile</button>
            </div>
        </nav>
    )
}

export default Navbar;

