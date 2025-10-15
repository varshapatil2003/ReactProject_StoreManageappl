import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './Template/Header'
import '../node_modules/bootstrap/dist/css/bootstrap.css'
import ViewProducts from './products/ViewProducts'
import AddProducts from './products/AddProducts'
import ErrorMessage from './Template/ErrorMessage'
import '../node_modules/bootstrap-icons/font/bootstrap-icons.css'
import EditProduct from './products/EditProduct'


function App() {
   const [count, setCount] = useState(0)

   return (
      <>
         <BrowserRouter>
            <div>

               <Header></Header>

               <Routes>
                  <Route path='/addproduct' element={<AddProducts></AddProducts>}></Route>
                  <Route path='/viewproduct' element={<ViewProducts></ViewProducts>}></Route>
                  {/* <Route path='*' element={<ErrorMessage></ErrorMessage>}></Route> */}
                  <Route path='/edit/:id' element={<EditProduct></EditProduct>}></Route>
                  

               </Routes>


            </div>
         </BrowserRouter>
      </>
   )
}

export default App
