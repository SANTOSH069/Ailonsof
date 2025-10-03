import Image from 'next/image'
import React from 'react'
import MonzaCircuit from '../../public/images.png';

const Racecard = () => {
  return (
    <div className='w-full h-42 bg-green-700 rounded-2xl flex lg:max-w-3xl lg:min-w-[600px] lg:items-center p-4 z-50'>
      <div className='flex flex-col flex-1'>
        <h1 className='text-neutral-100 font-extrabold tracking-tighter text-4xl mt-2'>
          Race Week
        </h1>
        <div className='flex flex-col justify-center'>
          <h2 className='text-neutral-200 font-semibold tracking-tighter text-3xl mt-1'>
            Monza
          </h2>
          <p className='text-neutral-200 font-medium tracking-tighter text-lg mt-1'>
            19th - 21st September 2025
          </p>
        </div>
      </div>
      <div className="flex items-center ml-6">
        <Image
          src={MonzaCircuit}
          width={80}
          height={80}
          alt='monza circuit'
          className="rounded-xl shadow-lg"
        />
      </div>
    </div>
  )
}

export default Racecard
