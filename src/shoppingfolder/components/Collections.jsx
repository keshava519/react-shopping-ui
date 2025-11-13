import React from 'react'

const Collections = (props) => {
    const {title,image1,image2,image3}=props.gentsData
  return (
    <div className='collectionSection'>
        {title}
        <div className="menImages">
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

export default Collections
