import Image from "next/image";

import tel from "../../../public/assets/tel.png";
import email from "../../../public/assets/email.png";
import max from "../../../public/assets/max.png";
import location from "../../../public/assets/location.png";
import vk from "../../../public/assets/vk.png";

function Footer() {
  return (
    <footer className="site-footer" id="contacts">
      <div className="footer-grid">
        <div>
          <p className="footer-name display">Селиванова Мария Сергеевна</p>
          <p className="role">Врач-косметолог</p>
        </div>

        <address className="contacts">
          <a className="contact" href="tel:+79082468092">
            <span className="ico ico-tel" aria-hidden="true"></span>
            <span>+7 908 246-80-92</span>
          </a>
          <a className="contact" href="mailto:makkaloy@mail.ru">
            <span className="ico ico-mail" aria-hidden="true"></span>
            <span>makkaloy@mail.ru</span>
          </a>
          <a
            className="contact"
            href="https://vk.com/cosmetologist_sms"
            target="_blank"
            rel="noreferrer"
          >
            <Image
              src={vk}
              alt=""
              className="brandlogo"
              width="20"
              height="20"
            />
            <span>cosmetologist_sms</span>
          </a>
          <a
            className="contact"
            href="https://max.ru/u/f9LHodD0cOKinE_8BHnrHULTsgGQsSsXpOVIwt2WpO1_VYEGbkwXU92hFOk"
            target="_blank"
            rel="noreferrer"
          >
            <Image
              src={max}
              alt=""
              className="brandlogo"
              width="20"
              height="20"
            />
            <span>Написать в MAX</span>
          </a>
          <a
            className="contact"
            href="https://yandex.ru/maps/?pt=55.476565,57.287256&z=15&l=map"
            target="_blank"
            rel="noreferrer"
          >
            <span className="ico ico-place" aria-hidden="true"></span>
            <span>Оса, ул. Степана Разина, 81, каб. 7</span>
          </a>
        </address>
      </div>

      <p className="disclaimer">
        Имеются противопоказания. Необходима консультация специалиста.
      </p>
      <p className="disclaimer">
        Информация носит справочный характер и не является публичной офертой.
        Стоимость подтверждается при записи.
      </p>
    </footer>
  );
}

export default Footer;
