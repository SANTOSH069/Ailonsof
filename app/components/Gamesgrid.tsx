import React from 'react'
import Game from './Game'


const Gamesgrid = () => {
  return (
    <div className='w-full pl-2 pr-2 grid grid-cols-2 gap-x-2 gap-y-2  md:grid-row-2 '>
      <Game
        title="Lights Out"
        description="The five red starting lights hang.Flx Your reflexes by pulling the throttle fater than your rivals."
        imageUrl='../../public/lightsout.png'
        noOnline={2400}
        />
        <Game
        title="Lights Out"
        description="The five red starting lights hang.Flx Your reflexes by pulling the throttle fater than your rivals."
        imageUrl='../../public/lightsout.png'
        noOnline={2400}
        />
        <Game
        title="Lights Out"
        description="The five red starting lights hang.Flx Your reflexes by pulling the throttle fater than your rivals."
        imageUrl='../../public/lightsout.png'
        noOnline={2400}
        />
        <Game
        title="Lights Out"
        description="The five red starting lights hang.Flx Your reflexes by pulling the throttle fater than your rivals."
        imageUrl='../../public/lightsout.png'
        noOnline={2400}
        />
        <Game
        title="Lights Out"
        description="The five red starting lights hang.Flx Your reflexes by pulling the throttle fater than your rivals."
        imageUrl='../../public/lightsout.png'
        noOnline={2400}
        />
        
    </div>
  )
}

export default Gamesgrid
