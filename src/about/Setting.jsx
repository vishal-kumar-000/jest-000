import React from 'react'

const Setting = () => {
  return (
    <div>
       <h1>this is setting</h1>
       <div>
        <div className='grid grid-cols-2 grid-cols-12 gap-1'>
        <div className='bg-red-500 p-3 row-span-2 col-span-2'>1</div>
        <div className='bg-orange-500 p-3'>2</div>
        <div className='bg-blue-500 p-3'>3</div>
       </div>
       </div>
    </div>
  )
}

export default Setting
