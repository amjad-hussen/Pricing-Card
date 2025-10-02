import { CircleCheckBig } from 'lucide-react';
import React from 'react';

const FeatureData = ({feature}) => {
    return (
        <p className='flex mt-4 font-bold text-blue-950'> <CircleCheckBig className='mr-2'></CircleCheckBig> {feature}</p>
    );
};

export default FeatureData;