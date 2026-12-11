import { Currents } from "../brand/Currents";
import { content } from "../../lib/content.ts";
import { clubeUrl, farolUrl, instagramHandle, instagramUrl } from "../../lib/links";

export function Footer() {
  const { footer } = content;
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__inner">
        <div className="site-footer__brand">
          <Currents variant="band" className="site-footer__mark" />
          <div>
            <p className="site-footer__word">Farol em Movimento</p>
            <p>{footer.part}</p>
          </div>
        </div>
        <ul className="site-footer__links">
          <li>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
              Instagram {instagramHandle}
            </a>
          </li>
          <li>
            <a href={farolUrl()} target="_blank" rel="noopener">
              {footer.back}
            </a>
          </li>
          <li>
            <a href={clubeUrl} target="_blank" rel="noopener">
              Conheça o Clube Farol
            </a>
          </li>
        </ul>
        <p className="site-footer__legal">{`© ${new Date().getFullYear()} Farol · Joana Barros`}</p>
      </div>
    </footer>
  );
}
