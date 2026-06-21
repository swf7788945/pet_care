"use client";

import { useEffect, useState } from "react";
import { PawLogo } from "./PawLogo";
import styles from "@/app/Home.module.css";

const links = [
  ["#services", "洗护服务"],
  ["#about", "关于我们"],
  ["#store", "店内环境"],
  ["#process", "洗护流程"],
  ["#reviews", "毛孩口碑"],
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.navWrap} ${scrolled ? styles.scrolled : ""}`} id="top">
      <nav className={`${styles.container} ${styles.nav}`} aria-label="主导航">
        <a className={styles.brand} href="#top" aria-label="沐爪宠物洗护首页">
          <span className={styles.brandMark}><PawLogo /></span>
          沐爪 MU PAW
        </a>
        <div className={`${styles.navLinks} ${open ? styles.open : ""}`}>
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </div>
        <a className={`${styles.btn} ${styles.btnPrimary} ${styles.navBtn}`} href="#booking">
          立即预约 <span>→</span>
        </a>
        <button
          className={styles.menuBtn}
          type="button"
          aria-label={open ? "关闭导航菜单" : "打开导航菜单"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "×" : "☰"}
        </button>
      </nav>
    </header>
  );
}
