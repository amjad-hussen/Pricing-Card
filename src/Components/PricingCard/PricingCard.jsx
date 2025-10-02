import React from 'react';
import FeatureData from './featureData';

const PricingCard = ({prices}) => {
    const {title, description, price , features} = prices;
    return (
        <div> 
            <div className='  bg-white shadow-2xl rounded-xl  p-15 h-full flex flex-col  '>
                <h1 className='text-6xl font-bold text-blue-950'>{title}</h1>
                <p className='text-xl font-bold text-blue-950 mt-2'>{description}</p>
                <h2 className='text-xl font-bold text-blue-950 mt-2'>${price}</h2>
               <div className='  flex-1'>
                 {
                 features.map(feature =>  <FeatureData feature ={feature}></FeatureData>)   
                }
               </div>
                <button className='btn w-full mt-5 p-8 font-bold rounded-md bg-blue-950 text-white'>Subscribe</button>
            </div>
        </div>
    );
};

export default PricingCard;