import React from 'react'
import { TbFileSpark } from "react-icons/tb";
import { motion } from "motion/react"

const STATUS = {
    done: {label: 'Done', color: 'bg-green-500'},
    inProgress: {label: 'In Progress', color: 'bg-yellow-500'},
    pending: {label: 'Pending', color: 'bg-red-500'},
}

function Card({desc, status, reference}) {

    const [currentStatus, setCurrentStatus] = React.useState(status);

    const footerClass = `absolute left-0 bottom-0 w-full py-4 rounded-b-[50px] transition-colors duration-300 ${STATUS[currentStatus].color} flex justify-center items-center`;

    return (
         <motion.div drag dragConstraints={reference} dragElastic={0.2} whileDrag={{scale:1.2}} dragTransition={{bounceStiffness:20, bounceDamping:15}}
        className=' relative shrink-0 w-50 h-62 rounded-[50px] bg-zinc-900/90 text-white px-5 py-10 overflow-hidden'>
            <TbFileSpark />
            <p className='mt-5 font-semibold text-sm leading-tight '> {desc} </p>

            {/* footer part */}
            <div className={footerClass}>
                <select
                    value={currentStatus}
                    onChange={(e) => setCurrentStatus(e.target.value)}
                    className="bg-transparent text-white font-semibold outline-none cursor-pointer appearance-none text-center w-full"
                >
                    <option className="text-black" value="done">Done</option>
                    <option className="text-black" value="inProgress">In Progress</option>
                    <option className="text-black" value="pending">Pending</option>
                </select>
            </div>
        </motion.div>
    )
}

export default Card