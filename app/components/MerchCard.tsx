import React from 'react'
import Image from 'next/image'

interface MerchCardProps {
    ProdName : string,
    Rating : number,
    Description : string,
    ImageUrl : string
    price: number;
}

const MerchCard : React.FC<MerchCardProps> = ({ProdName, Rating, Description, ImageUrl}) => {
  return (
    <div className='w-full max-w-sm bg-white shadow-md rouded-sm flex flex-col  '>
        <div className='p-4 flex justify-center items-center '>
        <Image src={ImageUrl} alt={ProdName} width={300} height={300}/>
        </div>
        <div className='flex flex-row items-center justify-between p-4 text-black font-bold text-2xl border-black/45'>
            {ProdName}
            <div className='flex items-center gap-2 text-black'>
               {Rating} ⭐ 
            </div>
        </div> 
        <div className='text-md text-black p-4 bg-neutral-200 '>
            {Description}
        </div>
        <div className='w-full p-4 text-center items-center bg-green-600 hover:bg-green-800 transition-all duration-200 ease-in-out text-white text-xl font-bold cursor-pointer '>
            Buy Now
        </div>
    </div>
  )
}

export default MerchCard
