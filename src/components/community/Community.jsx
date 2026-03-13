import './community.scss'

const Community = () => {
  return (  
  <div className="community">
    <div className="containrt community__container">
      <h1 className="community__title">JOIN SHOPPING COMMUNITY TO GET MONTHLY PROMO</h1>
      <p className="community__desc">Type your email down below and be young wild generation</p>
      <div className="community__form">
        <input type="text" placeholder='Add your email here'/>
        <button className='community__button btn-hover'>SEND</button>
      </div>
    </div>
  </div>
  );
}

export default Community;