import './mobile.scss'

import appleImg from './../../img/images/Rectangle 55.png'
import googleImg from './../../img/images/Rectangle 18.png'
import phoneImg from './../../img/images/Group 88.png'

const Mobile = () => {
  return ( 
  <div className="mobile">
    <div className="container mobile__container">
      <div className="mobile__content">
    <div className="mobile__text">
      <h1 className="mobile__title">DOWNLOAD APP & <br />
GET THE VOUCHER!</h1>
      <p className="mobile__desc"> Get 30% off for first transaction using <br />
Rondovision mobile app for now.</p>
      </div>
      <div className="mobile__icons"> 
        <img src={appleImg} alt="apple"  className='btn-hover mobile-img'/>
        <img src={googleImg} alt="google" className='btn-hover mobile-img' />
      </div>
      </div>
      <img src={phoneImg} alt=""  className='img mobile__img'/>
    </div>
  </div>
  );
}

export default Mobile;