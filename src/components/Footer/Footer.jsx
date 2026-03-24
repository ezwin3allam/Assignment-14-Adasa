import React from 'react';
import styles from './Footer.module.css';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className={styles.footerWrapper} dir="rtl">
      <div className="container position-relative">
        <div className={styles.glow1}></div>
        <div className={styles.glow2}></div>
        <div className="row gy-5">

          <div className="col-lg-4 col-md-6">
            <div className={styles.brandRow}>
              <div className={styles.brandIcon}>ع</div>
              <span className={styles.brandLabel}>عدسة</span>
            </div>
            <p className={styles.brandInfo}>
              مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم.
            </p>
            <div className={styles.socialRow}>
              <div className={styles.socialIcon}>
                <i className='fa-brands fa-x-twitter'></i>
              </div>
              <div className={styles.socialIcon}>
                <i className='fa-brands fa-github'></i>
              </div>
              <div className={styles.socialIcon}>
                <i className='fa-brands fa-linkedin-in'></i>
              </div>
              <div className={styles.socialIcon}>
                <i className='fa-brands fa-youtube'></i>
              </div>
            </div>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5 className={styles.colHeading}>استكشف</h5>
            <ul className={styles.navLinks}>
              <li><Link to="/home" className={styles.linkItem}>الرئيسية</Link></li>
              <li><Link to="/blog" className={styles.linkItem}>المدونة</Link></li>
              <li><Link to="/about" className={styles.linkItem}>من نحن</Link></li>
            </ul>
          </div>

          <div className="col-lg-2 col-md-6">
            <h5 className={styles.colHeading}>التصنيفات</h5>
            <ul className={styles.navLinks}>
              <li><Link to="/blog?category=إضاءة" className={styles.linkItem}>إضاءة</Link></li>
              <li><Link to="/blog?category=بورتريه" className={styles.linkItem}>بورتريه</Link></li>
              <li><Link to="/blog?category=مناظر طبيعية" className={styles.linkItem}>مناظر طبيعية</Link></li>
              <li><Link to="/blog?category=تقنيات" className={styles.linkItem}>تقنيات</Link></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5 className={styles.colHeading}>ابقى على اطلاع</h5>
            <p className="mb-3">اشترك للحصول على أحدث المقالات والتحديثات.</p>
            <form>
              <input type="email" className={styles.emailField} placeholder="أدخل بريدك الإلكتروني" />
              <button type="button" className={styles.joinBtn}>اشترك</button>
            </form>
          </div>

        </div>

        <div className={`row ${styles.footerBottom} mt-4 pt-3`}>
          <div className="col-md-6 text-center text-md-end mb-3 mb-md-0">
            &copy; 2026 عدسة. صنع بكل <span className={styles.heartMark}><i className="fa-solid fa-heart" /></span> جميع الحقوق محفوظة.
          </div>
          <div className="col-md-6 text-center text-md-start">
            <div className={styles.legalLinks}>
              <Link to="/privacy" className={styles.linkItem}>سياسة الخصوصية</Link>
              <Link to="/terms" className={styles.linkItem}>شروط الخدمة</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
