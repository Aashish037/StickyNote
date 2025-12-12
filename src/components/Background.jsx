import React from 'react'

function Background() {
    return (
        <>
            <div className='w-full h-screen fixed z-2'>
                <div className='absolute top-[5%] w-full py-8 flex justify-center  text-xl font-semibold text-zinc-500 '>Work in progress</div>
                <h1 className=' absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-zinc-900 text-[13vw] leading-none tracking-tighter font-semibold  '>TO-DO.</h1>
            </div>
        </>
    )
}

export default Background
