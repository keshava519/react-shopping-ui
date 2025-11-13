import React from 'react'

const Womencollections = (props) => {
  const {title,image1,image2,image3}=props.womenData
  return (
    <div className='womenCollection'>
        {title}
      <div className='womenImages'>
        <img src={image1} alt={title} />
        <img src={image2} alt={title} />
        <img src={image3} alt={title} />
        <img src={image1} alt={title} />
        <img src={image2} alt={title} />
        <img src={image3} alt={title} />
      </div>
    </div>
  )
}
export default Womencollections;
