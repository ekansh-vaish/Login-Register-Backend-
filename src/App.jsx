
import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import Login from './components/Login'
import Signup from './components/Signup'
import Logout from './components/Logout'


function App() {


  return (
    <>
     <BrowserRouter>
     <Routes>
            <Route path='/' element={<Login/>}></Route>

      <Route path='/register' element={<Signup/>}></Route>
      <Route path='/login' element={<Login/>}></Route>
      <Route path='/logout' element={<Logout/>}></Route>

     </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
