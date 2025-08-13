
import { useState,useEffect } from 'react'
import authservice from './Appwrite/Auth'
import {useDispatch} from 'react-redux'
import {login,logout} from './store/authSlice'
import './App.css'
import {Header,Footer} from './Components'

function App() {
  const [loading,setLoading]=useState(true)
  const dispatch=useDispatch()

  useEffect(()=>{
    authservice.getCurrrentUser()
    .then((userData)=>{
      if(userData){
        dispatch(login({userData}))
      }
      else{
        dispatch(logout())
      }
    })
    .finally(()=>{setLoading(false)})
  },[])
  

//incase of return we are using another way (conditional rendering)
  return !loading ? (
    <div className='min-h-screen flex flex-wrap content-between bg-gray-500'>
      <div className="w-full block">
        <Header/>
        <main>
         TODO: {/* <Outlet/> */}
        </main>
        <Footer/>
      </div>
    </div>
  ) : null 


}

export default App
