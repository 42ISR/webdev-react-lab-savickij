import "./Footer.css"

const Footer = () => {
    return (
       <footer className="footer">
    <div className="container footer__inner">
      <div className="footer__col">
        <div className="logo logo--light">Code<span>Camp</span></div>
        <p className="footer__text">Онлайн-школа программирования с 2018 года</p>
      </div>
      <div className="footer__col">
        <h4 className="footer__title">Разделы</h4>
        <a href="#" className="footer__link">Курсы</a>
        <a href="#" className="footer__link">Преподаватели</a>
        <a href="#" className="footer__link">Отзыв</a>
      </div>
      <div className="footer__col">
        <h4 className="footer__title">Контакт</h4>
        <p className="footer__text">info@ds.exemple</p>
        <p className="footer__text">+7 (999) 122-45-68</p>
      </div>
    </div>
    <div className="footer__bottom">
      <p>© 2026 Camp. Все права защищены.</p>
    </div>
  </footer> 
    )
}

export default Footer