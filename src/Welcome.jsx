import React, { Fragment } from 'react'
import { Outlet } from 'react-router-dom'
import Setting from './about/Setting'
import Location from './about/Location'
const Welcome = () => {
  return (
    <Fragment>
       
        <div className='grid sm:grid-cols-2 min-h-100 text-center'>
            <div className='h-screen flex flex-col items-center justify-center bg-red-500 text-white'>1
                <h1>First Page of Welcome Page</h1>
                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Laboriosam architecto illum veniam accusamus distinctio! Unde architecto quia nulla modi magni.</p>
            </div>
            <div className='bg-orange-500 '>2
              
            </div>
        </div>
    </Fragment>
  )
}

export default Welcome
