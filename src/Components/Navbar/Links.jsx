import React from 'react';

const Links = ({link}) => {
    return (
        <div className='p-2 '>
            <li className='mr-10 '>
                <a href={link.path}>{link.name}</a>
            </li>
        </div>
    );
};

export default Links;