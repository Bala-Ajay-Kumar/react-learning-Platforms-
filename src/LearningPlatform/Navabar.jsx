import React from 'react'

const Navabar = () => {
  return (
    <div className="navbarsection">   
       <div className="logo">
         <h2>Learning Platform</h2>
       </div>
       <div className="search">
         <input type="text" placeholder='Search for courses' />
       </div>
       <div className="menu">
         <ul>
           <li>Home</li>
           <li>Courses</li>
           <li>About</li>
           <li>Contact</li>
         </ul>
       </div>
    </div>
  )
}

export default Navabar
