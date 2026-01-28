import React from 'react'
import { useNavigate } from 'react-router-dom';
function NavBar(){

      const navigate = useNavigate();
    
        function handleContainerClick(){
            navigate('/');
        }
    return(
        <div className='mb-20'>
        <div className="navContainer w-full h-20 lg:h-15 bg-gray-500 px-10 md:px-20 lg:px-50">
            <div className="navbar w-full h-full flex flex-wrap justify-center lg:justify-between">
                <div className="logo flex items-center gap-2 cursor-pointer" onCLick={handleContainerClick}>
                    <img className='w-8' src="./src/assets/NU_shield.svg.png" alt="" />
                    <h1 className='text-white text-2xl  '>NU DASMARINAS </h1>
                </div>
                <div className="userLog flex items-center">
                    <h1 className='text-white text-xl'>Hi, Username</h1>

                </div>
            </div>
        </div>
        <div className="navYellow w-full h-1 "></div>
        </div>
    )
}
export default NavBar;