import React from 'react'
import CardComponent from './components/Card-Component/CardComponent'
import RegisterComponent from './components/client-component/registerComponent'

const page = () => {
  return (
    <div className='Container'>
        <CardComponent/>
        <RegisterComponent/>
    </div>
  )
}

export default page