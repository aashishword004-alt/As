import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './home'
import Login from './login'
import Register from './reg'
import ForgotPassword from './fp'

function App()
{
return(
    <BrowserRouter> 
    <Routes>
        <Route path='/' element={<Login/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/reg' element={<Register/>}/>
        <Route path='/fp' element={<ForgotPassword/>}/>
    </Routes>
    </BrowserRouter>
)
}

createRoot(document.getElementById('root')).render(<App/>)
