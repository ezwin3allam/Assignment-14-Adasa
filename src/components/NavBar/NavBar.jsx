import React from 'react';
import styles from './NavBar.module.css';
import img from '../../assets/image.png';
import { NavLink } from 'react-router-dom';

const NavBar = () => {
  return (
    <nav className={`navbar navbar-expand-lg ${styles.navWrapper} sticky-top`} dir="rtl">
      <div className="container-fluid max-w-7xl px-4 position-relative d-flex justify-content-between align-items-center">
        <NavLink className={`navbar-brand ${styles.logoArea}`} to="/">
          <div className={styles.imgFrame}>
            <img src={img} alt="Logo" className={styles.siteLogo} />
          </div>
          <div className="d-flex flex-column">
            <span className={styles.siteTitle}>عدسة</span>
            <span className={`d-none d-sm-block ${styles.siteTagline}`}>عالم التصوير الفوتوغرافي</span>
          </div>
        </NavLink>

        <div className={`d-none d-lg-flex ${styles.centerNav}`}>
          <div className={styles.navPills}>
            <NavLink
              to="/home"
              className={({ isActive }) => `${styles.navItem} ${(isActive || location.pathname === '/') ? styles.navItemActive : ''}`}
            >
              الرئيسية
            </NavLink>
            <NavLink
              to="/blog"
              className={({ isActive }) => `${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
            >
              المدونة
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) => `${styles.navItem} ${isActive ? styles.navItemActive : ''}`}
            >
              من نحن
            </NavLink>
          </div>
        </div>

        <div className="d-flex align-items-center gap-2 gap-md-3">
          <div className="d-none d-lg-flex align-items-center gap-3">
            <button className={styles.actionBtn}>
              <i className="fa-solid fa-magnifying-glass"></i>
            </button>
            <NavLink to="/blog" className={styles.readBtn}>
              ابدأ القراءة
            </NavLink>
          </div>
          <button
            className={`navbar-toggler d-lg-none ${styles.hamburgerBtn}`}
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mobileMenu"
            aria-controls="mobileMenu"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <i className="fa-solid fa-bars"></i>
          </button>
        </div>
      </div>

      <div className="container-fluid px-4 d-lg-none">
        <div className="collapse navbar-collapse mt-3" id="mobileMenu">
          <div className={styles.mobileNav}>
            <div className="d-flex flex-column gap-1">
              <NavLink
                to="/home"
                className={({ isActive }) => `${styles.mobileNavItem} ${isActive ? styles.mobileNavItemActive : ''}`}
              >
                الرئيسية
              </NavLink>
              <NavLink
                to="/blog"
                className={({ isActive }) => `${styles.mobileNavItem} ${isActive ? styles.mobileNavItemActive : ''}`}
              >
                المدونة
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) => `${styles.mobileNavItem} ${isActive ? styles.mobileNavItemActive : ''}`}
              >
                من نحن
              </NavLink>
              <NavLink to="/start" className={`${styles.readBtnMobile} mt-2`}>
                ابدأ القراءة
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
