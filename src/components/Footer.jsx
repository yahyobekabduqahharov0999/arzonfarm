import "./Footer.css";

import logo from "../assets/logo.png";
import playstore from "../assets/google-play.png";
import appstore from "../assets/app-store.png";

import {
  FaTelegramPlane,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaArrowUp,
} from "react-icons/fa";

import {
  MdOutlinePhone,
  MdOutlineMailOutline,
  MdOutlineLocationOn,
  MdOutlineSecurity,
} from "react-icons/md";

import { FiClock } from "react-icons/fi";

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

const Footer = () => {
  return (
    <footer className="footer1">
      <div className="footer-container">
        {/* LEFT */}
        <div className="footer-box-big">
          <div className="footer-box">
            <div className="footer-logo">
              <img src={logo} alt="" />
              <h2>ARZONFARM</h2>
            </div>
            <p>
              ARZONFARM — dorixonalar, kuryerlar va foydalanuvchilar uchun
              yagona boshqaruv tizimi. Bizning maqsadimiz sog'liqni saqlashni
              yanada qulay qilish.
            </p>
            <div className="socials">
              <a href="#">
                <FaTelegramPlane />
              </a>
              <a href="#">
                <FaInstagram />
              </a>
              <a href="#">
                <FaFacebookF />
              </a>
              <a href="#">
                <FaYoutube />
              </a>
            </div>
          </div>

          {/* COMPANY */}

          <div className="footer-box1">
            <h3>TIZIM HAQIDA</h3>
            <ul>
              <li>Biz haqimizda</li>
              <li>Imkoniyatlar</li>
              <li>Narxlar</li>
              <li>Yangiliklar</li>
              <li>Aloqa</li>
            </ul>
          </div>

          {/* HELP */}

          <div className="footer-box2">
            <h3>YORDAM</h3>
            <ul>
              <li>Qo'llanma</li>
              <li>Savol-javob</li>
              <li>Qo'llab-quvvatlash</li>
              <li>Maxfiylik siyosati</li>
              <li>Foydalanish shartlari</li>
            </ul>
          </div>

          {/* CONTACT */}

          <div className="footer-box3">
            <h3>ALOQA</h3>
            <ul className="contact">
              <li>
                <MdOutlineLocationOn className="location" />
                Toshkent, O'zbekiston
              </li>
              <li>
                <MdOutlinePhone className="phone1" />
                +998 70 164 09 99
              </li>
              <li>
                <MdOutlineMailOutline className="email" />
                info@arzonfarm.uz
              </li>
              <li>
                <FiClock className="clock" />
                Har kuni 09:00 - 18:00
              </li>
            </ul>
          </div>

          {/* NEWSLETTER */}
          <div className="vertikal"></div>

          <div className="footer-box4">
            <h3>YANGILIKLARGA OBUNA</h3>
            <p>Yangi imkoniyatlar va yangiliklardan xabardor bo'ling.</p>
            <div className="bosma">
              <input type="email" placeholder="Email manzilingiz" />
              <button>
                OBUNA BO'LISH <FaTelegramPlane className="telegram" />
              </button>
            </div>
          </div>
        </div>
        <div className="horizontal"></div>
        {/* Footer Bottom */}

        <div className="footer-bottom">
          <div className="footer-security">
            <div className="security-left">
              <MdOutlineSecurity className="security-icon" />
              <p>Ma'lumotlaringiz 256-bit SSL sertifikati bilan himoyalangan</p>
            </div>
            <div className="vertikal1"></div>
            <div className="payment">
              <div className="pay-card">VISA</div>
              <div className="pay-card">MasterCard</div>
              <div className="pay-card">UZCARD</div>
              <div className="pay-card">HUMO</div>
            </div>
            <div className="vertikal2"></div>
            <div className="certificate">
              <div className="cert">
                <h4>ISO</h4>
                <span>27001</span>
              </div>
              <div className="cert">
                <h4>GDPR</h4>
                <span>Compliant</span>
              </div>
            </div>
            <div className="stores">
              <h2>Mobil ilovamizni yuklab oling</h2>
              <div className="stores1">
                <img src={playstore} alt="" className="store1" />
                <img src={appstore} alt="" className="store2" a />
              </div>
            </div>
          </div>
          <div className="horizontal"></div>
          <div className="footer-copy">
            <p>© 2026 ARZONFARM. Barcha huquqlar himoyalangan.</p>
            <button className="scroll-top" onClick={scrollToTop}>
              <FaArrowUp />
              Yuqoriga
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
