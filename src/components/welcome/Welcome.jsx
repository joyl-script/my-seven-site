import welcomeImg from './../../img/images/Group 86.png'
import './welcome.scss'

function Welcome() {
  return(
    <main className="main">
      <section className="welcome container">
        <div className=" welcome__container">
          <div className="welcome__text">
            <h1 className="welcome__title">
              <span className='wrap-white'>
                <span>LET’S</span>
              </span>
              <br />
              EXPLORE
              <br />
              <span className='wrap-yellow'>
                <span>UNIQUE</span>
              </span>
              <br />
              CLOTHES. 
              </h1>
              <p className="welcome__desc">Live for Influential and Innovative fashion!</p>
              <button className="button btn-hover">
              Shop Now
              </button>
          </div>
          <div className="welcome__img">
            <img src={welcomeImg} alt="girl" className='welcome__img'/>
          </div>
        </div>
      </section>
    </main>
  ) 
}

export default Welcome