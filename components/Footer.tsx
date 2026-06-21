import { PawLogo } from "./PawLogo";
import styles from "@/app/Home.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerTop}>
          <div><a className={styles.brand} href="#top"><span className={styles.brandMark}><PawLogo /></span>沐爪 MU PAW</a><p>认真对待每一次洗护，也认真对待每一份小小的信任。</p></div>
          <div className={styles.footerLinks}><a href="#services">服务项目</a><a href="#about">品牌理念</a><a href="#store">店内环境</a><a href="#pricing">价格参考</a><a href="#booking">联系我们</a></div>
        </div>
        <div className={styles.copyright}><span>© 2026 沐爪宠物洗护 MU PAW. All rights reserved.</span><span>愿每只毛孩子都被温柔以待。</span></div>
      </div>
    </footer>
  );
}
