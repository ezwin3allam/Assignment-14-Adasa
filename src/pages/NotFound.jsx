import React from 'react';
import { Link } from 'react-router-dom';
import styles from './assets/notFound.module.css';

const NotFound = () => {
  return (
    <main className={styles.errorPage}>
      <div className={styles.errorContent}>

        <div className={styles.gridPat}></div>

        <div className={styles.glowsWrapper}>
          <div className={`${styles.glowBlob} ${styles.glowOrange}`}></div>
          <div className={`${styles.glowBlob} ${styles.glowYellow}`}></div>
        </div>

        <div className="container position-relative z-2 text-center px-4" style={{ maxWidth: '600px' }}>

          <div className={styles.codeWrapper}>
            <h1 className={styles.codeText}>404</h1>
            <div className={styles.codeGlow}>404</div>
          </div>

          <div className={styles.emojiBox}>
            <div className={styles.iconRing}>
              <div className={styles.ringBg}></div>
              <i className={`fa-regular fa-face-frown ${styles.faceIcon}`}></i>
            </div>
            <div className={styles.ornamentSquare}></div>
            <div className={styles.ornamentDot}></div>
          </div>

          <h2 className={styles.errorHeading}>عفواً! الصفحة غير موجودة</h2>
          <p className={styles.errorDesc}>
            الصفحة التي تبحث عنها غير موجودة أو تم نقلها. دعنا نعيدك إلى المسار الصحيح.
          </p>

          <div className="d-flex flex-column flex-sm-row justify-content-center gap-3 mb-5">
            <Link to="/" className={styles.homeBtn}>
              <i className="fa-solid fa-house ms-2"></i>
              الذهاب للرئيسية
            </Link>
            <Link to="/blog" className={styles.blogBtn}>
              <i className="fa-solid fa-blog ms-2"></i>
              تصفح المقالات
            </Link>
          </div>

          <div className={styles.helpLinks}>
            <p className="text-secondary mb-3 small">قد تجد هذه مفيدة:</p>
            <div className="d-flex justify-content-center flex-wrap gap-3 text-sm">
              <Link to="/blog" className={styles.helpLink}>المدونة</Link>
              <span className="text-secondary">•</span>
              <Link to="/about" className={styles.helpLink}>من نحن</Link>
              <span className="text-secondary">•</span>
              <Link to="/privacy" className={styles.helpLink}>الخصوصية</Link>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
};

export default NotFound;
