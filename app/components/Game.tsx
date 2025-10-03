import React from 'react'
import Image from 'next/image';
import LightsOut from '../../public/lightsout.png';
interface GameProps {
    title: string;
    description: string;
    imageUrl : string
    link ?: string;
    noOnline?: number;
}

const Game: React.FC<GameProps> = ({ title, description, imageUrl, link, noOnline }) => {
  return (
    <div className="w-full lg:max-w-3xl lg:min-w-[600px]bg-white shadow-lg rounded-2xl overflow-hidden flex flex-col transition-transform hover:scale-105">
      <Image
        src={LightsOut}
        alt={title}
        width={400}
        height={180}
        className="object-cover w-full h-40"
      />
      <div className="flex flex-col justify-between p-4 flex-1">
        <div>
          <h2 className="text-xl font-bold text-green-700 mb-2">{title}</h2>
          <p className="text-gray-600 text-sm mb-3">{description}</p>
        </div>
        <div className="flex items-center gap-2  justify-between mt-4">
          {noOnline !== undefined && (
            <span className="flex items-center gap-1 bg-gradient-to-r from-green-400 to-green-600 text-white px-3 py-1 rounded-sm text-xs font-semibold shadow-md">
              <svg width="16" height="16" fill="currentColor" className="mr-1" viewBox="0 0 16 16">
                <circle cx="8" cy="8" r="8" fill="#22c55e"/>
                <text x="8" y="11" textAnchor="middle" fontSize="10" fill="#fff">👥</text>
              </svg>
              {noOnline} online
            </span>
          )}
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 hover:bg-green-700 text-white p-1 rounded-sm font-bold text-sm shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-400 focus:ring-offset-2 h-10"
            style={{ boxShadow: '0 0 10px #22c55e55' }}
          >
             Play
          </a>
        </div>
      </div>
    </div>
  )
}

export default Game
