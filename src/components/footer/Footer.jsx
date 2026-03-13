import './footer.scss'

import faceImg from './../../img/icons/Vector (2).svg'
import instImg from './../../img/icons/Vector (3).svg'
import twitImg from './../../img/icons/Vector (4).svg'

const menuLinks = [
  {id:1,
    title:'Company',
    links: [
      {id:1, text:'About' }, 
      {id:2, text: 'Contact us'}, 
      {id:3, text:'Support' }, 
      {id:3, text:'Careers' }, 
    ]
  },
  {id:2,
    title:'Quick Link',
    links: [
      {id:1, text:'Share Location' }, 
      {id:2, text: 'Orders Tracking'}, 
      {id:3, text:'Size Guide' }, 
      {id:3, text:'FAQs' }, 
    ]
  },
  {id:3,
    title:'Legal',
    links: [
      {id:1, text:'Terms & conditions' }, 
      {id:2, text: 'Privacy Policy'},  
    ]
  },
]

const Footer = () => {
  return (  
  <div id='footerCatalog' className="footer">
    <div className="container footer__container">
      <div className="fashion">
      <h1 className="fashion__title">FASHION</h1>
      <p className="fashion__desc">Complete your style with awesome clothes from us.</p>
      <div className="fashion__coz">
      <img src={faceImg} alt="faceboock" className='fashion__img btn-hover'/>
      <img src={instImg} alt="instagram" className='fashion__img btn-hover'/>
      <img src={twitImg} alt="twitter" className='fashion__img btn-hover'/>
      <a className='fashion__img-2 btn' href="#!">In</a>
      </div>
      </div>
        <nav className="menu">
      {menuLinks.map((column) => (
        <div key={column.id} className="menu__column">
        <h3 className="menu__title">{column.title}</h3>
      
        <ul className="menu__list">
          {column.links.map((link) => (
            <li key={link.id} className='menu__item link-hover'>
              <a href='#!'>{link.text}</a>
              </li>
          ))}
        </ul>
        </div>
      ))}
      </nav>
    </div>
  </div>
  );
}

export default Footer;