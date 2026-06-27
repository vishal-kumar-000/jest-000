import React, { useState } from 'react'
import { Link, Outlet } from 'react-router-dom';
const About = () => {
  const[statevar,stateFun] = useState({});
  const custom = (g)=>{
      console.log(g.target.innerHTML);
      let bgcolor = prompt("enter a bg color");
      let attr = prompt("enter a attribut");
      let fontsize = prompt("enter a font-size");
      stateFun({
        bgcolor,
        attr,
        fontsize,
      })
  }
  return (
    <div>
       <h1 onClick={custom} style={{backgroundColor:statevar.bgcolor,fontSize:statevar.fontsize}} className={statevar.attr}>this is about Page</h1>
     
       <Link to="/about/setting">About</Link>
       <Link to = "/about/location">Location</Link>
        
    </div>
    
  )
}

export default About
