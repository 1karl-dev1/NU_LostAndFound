import React from 'react'
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { FaRegUserCircle } from "react-icons/fa";
import { CiUser } from "react-icons/ci";
import { CiFolderOn } from "react-icons/ci";
import { FaHouseChimney } from "react-icons/fa6";
import { useNavigate } from 'react-router-dom';
function Home(){

    const navigate = useNavigate();

    function handleContainerClick(){
        navigate('/lostandfound', { viewTransition: true });
    }

    return(
        <div>
            <div className="homeContainer px-10 lg:px-50 h-full w-screen bg-black-200">
                <div className="topContainer flex items-bottom mb-5 gap-2 cursor-pointer ">
                    
                    <FaHouseChimney className='text-2xl'/>
                    <h1>Home</h1>
                 
                    
                
                 
                

                </div>
                <div className="underline h-0.5 bg-gray-300"></div>
                <div className="botContainer pt-10 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:wrap">

                   <div className="studentsCard w-80 h-30 flex shadow-xl px-2 py-2 gap-2 hover:bg-gray-200 cursor-pointer">
                    <div className="contRight flex ">
                        <CiUser className='text-2xl' />
                        
                    </div>
                    <div className="contLeft flex w-50 ">
                        <div>
                            <div className='flex items-center mb-1'>
                                <CiFolderOn className='text-blue-600'/>
                        <h1 className='bold text-sm text-blue-600'>Students</h1>
                        </div>
                        <p className='text-xs'>Collection of student information,data, grades</p>
                        </div>
                    </div>
                   </div>
                {/*Documents */}
                    <div className="studentsCard w-80 h-30 shadow-xl flex px-2 py-2 gap-2 hover:bg-gray-200 cursor-pointer">
                    <div className="contRight flex ">
                        <CiUser className='text-2xl' />
                        
                    </div>
                    <div className="contLeft flex w-50">
                        <div>
                            <div className='flex items-center mb-1'>
                                <CiFolderOn className='text-blue-600'/>
                        <h1 className='bold text-sm text-blue-600'>Documents</h1>
                        </div>
                        <p className='text-xs'>Collection of student information,data, grades</p>
                        </div>
                    </div>
                   </div>

                {/*Lost & Found */}
                    <div className="studentsCard w-80 h-30 shadow-xl flex px-2 py-2 gap-2 cursor-pointer hover:bg-gray-200" onClick={handleContainerClick}>
                    <div className="contRight flex ">
                        <CiUser className='text-2xl' />
                        
                    </div>
                    <div className="contLeft flex w-50">
                        <div>
                            <div className='flex items-center mb-1'>
                                <CiFolderOn className='text-blue-600'/>
                        <h1 className='bold text-sm text-blue-600'>Lost & Found</h1>
                        </div>
                        <p className='text-xs'>Collection of student information,data, grades</p>
                        </div>
                    </div>
                   </div>
                   
                   
                  
                </div>
            </div>
        </div>
    )
}
export default Home;