import React, { use } from 'react';
import PricingCard from '../PricingCard/PricingCard';

const PricingData = ({pricingPromise}) => {
    const pricingInfo = use(pricingPromise)
    // console.log(pricingInfo)

    return (
        <div className='container mx-auto'>
            <h1 className='text-5xl font-bold my-10 '>Get Our Membership</h1>
            <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch' >
                {
                pricingInfo.map(prices => <PricingCard key={prices.id} prices ={prices}></PricingCard>)
            }
            </div>
        </div>
    );
};

export default PricingData;