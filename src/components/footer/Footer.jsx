import { footerData } from "@/data/footerData";
import FooterAbout from "./FooterAbout";
import FooterLinks from "./FooterLinks";
import FooterContact from "./FooterContact";
import FooterBottom from "./FooterBottom";
import ScrollTopButton from "./ScrollTopButton";
import styles from "./Footer.module.css";

const Footer = () => {
  const {
    logo, description, address, linkColumns,
    phone, email, socials, copyright,
  } = footerData;

  return (
    <footer className={`${styles.footer} darkSection`}>
      <div className="container">
        <div className={styles.grid}>
          <FooterAbout logo={logo} description={description} address={address} />

          {linkColumns.map((links) => (
            <FooterLinks key={links[0].href} links={links} />
          ))}

          <FooterContact phone={phone} email={email} socials={socials} />
        </div>
      </div>

      <FooterBottom text={copyright} />
      <ScrollTopButton />
    </footer>
  );
};

export default Footer;