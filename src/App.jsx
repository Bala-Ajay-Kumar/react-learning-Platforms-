 import React from 'react'
 import Banner from './LearningPlatform/Banner'
 import MenuCard from './Platorm/MenuCard'
 import Footer from './Platorm/Footer'
 import './App.css'
 import Navabar from './LearningPlatform/Navabar'
 import {menuData} from './Platorm/data'
 const App = () => {
   return (
     <div>
       <Navabar />
       <Banner />
       <MenuCard menuData={menuData} />
       <Footer />
     </div>
   )
 }
 
 export default App
 