import React from 'react'

const MenuCard = (props) => {
    const{title,image1,price1,image2,price2,image3,price3,image4,price4,image5,price5,image6,price6,image7,price7,image8,price8}= props.menuData
  return (
    <div className="menusection"> 
      <div className="menutitle">
        <h3>{title}</h3>
      </div>
      <div className="menuimages">
        <img src={image1} alt="CSS3" />
        <p>{price1}</p>
        <img src={image2} alt="HTML5" />
        <p>{price2}</p>
        <img src={image3} alt="JavaScript" />
        <p>{price3}</p>
        <img src={image4} alt="React" />
        <p>{price4}</p>
      </div>
      <div className="menuimages">
        <img src={image5} alt="Node" />
        <p>{price5}</p>
        <img src={image6} alt="Python" />
        <p>{price6}</p>
        <img src={image7} alt="JavaScript" />
        <p>{price7}</p>
        <img src={image8} alt="Express" />
        <p>{price8}</p>
      </div>
    </div>
  )
}

export default MenuCard
