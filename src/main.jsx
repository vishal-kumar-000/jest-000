import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client';
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap/dist/js/bootstrap.bundle"
import './index.css'
import Welcome from './Welcome';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

import About from './about/About';
import Setting from './about/Setting';

createRoot(document.getElementById('root')).render(
  <StrictMode>

    
    <BrowserRouter>
       <Routes>
        <Route path = "" element = {<Welcome/>}></Route>
        <Route path = "/about" element = {<About/>}>
         <Route path = "" element = {<Setting/>}></Route>
        </Route>
        <Route path = "*" element = {<h2>The path does not exits</h2>}></Route>
       </Routes>
    </BrowserRouter>
  </StrictMode>
)
