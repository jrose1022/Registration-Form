import React from 'react'
import styles from './registerComponent.module.css'

const RegisterComponent = () => {
  return (
    <div className={styles.RegisterContainer}>
      <h1 className={styles.text}>
        Create your account
      </h1>
      <br />
      <label htmlFor="Name">Name: </label>
        <input type="text" placeholder='Enter your name'/>
      <br/>
      <label htmlFor="Email">Email: </label>
        <input type="email" placeholder='Enter your email'/>
      <br/>
      <label htmlFor="Name">Purpose of Visit: </label>
        <input type="text" placeholder='Enter your name'/>
      
    </div>
  )
}

export default RegisterComponent