import './payday.scss'
import paydayImg from './../../img/images/Group 87.png'

const Payday = () => {
  return ( 
  <div id='paydayLifestyle' className="payday">
      <img src={paydayImg} alt="girl" className='payday__img'/>
    <div className="container payday__container">
      <div className="payday__text">
        <h1 className="payday__title">
          <span className='payday-yellow'>
                <span>PAYDAY</span>
          </span><br />
          SALE NOW
        </h1>
        <p className="payday__desc">Spend minimal $100 get 30% off <br />
voucher code for your next purchase</p>
        <p className="payday__data"><span>1 June - 10 June 2021</span> <br />
          *Terms & Conditions apply</p>

          <button className="button btn-hover">
              Shop Now
          </button>
      </div>
    </div>
  </div>
  );
}

export default Payday;