import React from 'react';
import Card from './Card';
// import { motion } from "motion/react"

const ref = React.createRef(null);

const data =[
    {desc: 'Finish the grocery shopping.', status: 'done'},
    {desc: 'Prepare presentation slides for Monday meeting.', status: 'inProgress'},
    {desc: 'Book flight tickets for vacation.', status: 'pending'},
]

function Foreground() {
    return ( 
            <div ref={ref} className='fixed top-0 left-0 z-3 w-full h-full gap-8 p-5 flex flex-wrap'>
                {data.map((item, index) => (
                    <Card
                        key={index}
                        desc={item.desc}
                        status={item.status}
                        reference={ref} 
                    />
                ))}
            </div>
    )
}

export default Foreground