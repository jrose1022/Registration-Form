import styles from './cardComponent.module.css'

const CardComponent = () => {
  return (
   
        <div className={styles.DivContainer}>
          <h2 className={styles.WelcomeText}>Welcome to</h2>
          <img className={styles.logo} src="/logo.png" alt="Logo" />
          <h1 className={styles.schoolName}>Batumbakal School</h1>

          <div className={styles.paragraphContainer}>
            <p className={styles.description}>Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. A
              enean massa. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis, ultricies nec, 
              pellentesque eu, pretium quis, sem. Nulla consequat massa quis enim. Donec pede justo, fringilla vel, aliquet nec, vulputate eget, arcu. I
              n enim justo, rhoncus ut, imperdiet a, venenatis vitae, justo. Nullam dictum felis eu pede mollis pretium. Integer tincidunt. Cras dapibus. 
              Vivamus elementum semper nisi. Aenean vulputate eleifend tellus. 
              Aenean leo ligula, porttitor eu, consequat vitae, eleifend ac, enim. Aliquam lorem ante, dapibus in, viverra quis, feugiat a, tellus. Phasellus viverra nulla ut metus varius 
              laoreet. </p>
          </div>
        </div>
    
  )
}

export default CardComponent