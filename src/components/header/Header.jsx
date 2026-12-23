"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { headerData } from "@/data/headerData";
import NavMenu from "./NavMenu";
import HeaderActions from "./HeaderActions";
import MobileMenu from "./MobileMenu";
import styles from "./header.module.css";

const Header = () => {
  const [open, setOpen] = useState(false);
  const { logo, menu } = headerData;

  return (
    <header className={`${styles.header} on-dark`}>
      <div className={`container ${styles.row}`}>
        <Link href="/" className={styles.logo}>
          <Image src={logo.src} alt={logo.alt} width={124} height={36} priority />
        </Link>
        <NavMenu items={menu} />
        <HeaderActions onMenu={() => setOpen(true)} />
      </div>
      <MobileMenu items={menu} open={open} onClose={() => setOpen(false)} />
    </header>
  );
};

export default Header;