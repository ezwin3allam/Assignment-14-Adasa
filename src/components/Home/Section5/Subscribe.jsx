import React from 'react';
import styles from './Subscribe.module.css';

const Subscribe = ({ data }) => {
  const memberAvatars = data && data.posts
    ? [...new Set(data.posts.map(post => post.author.avatar))].slice(0, 3)
    : [];

  return (
    <section className={styles.subscribeSection}>
      <div className={styles.bgGlow}></div>
      <div className="container">
        <div className={styles.card}>

          <div className={styles.mailIcon}>
            <i className="fa-regular fa-envelope"></i>
          </div>

          <h2 className={styles.cardTitle}>اشترك في نشرتنا الإخبارية</h2>
          <p className={styles.cardDesc}>
            احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني
          </p>

          <div className={styles.inputGroup}>
            <input
              type="email"
              placeholder="أدخل بريدك الإلكتروني"
              className={styles.mailInput}
            />
            <button className={styles.signupBtn}>
              اشترك الآن
            </button>
          </div>

          <div className={styles.cardFooter}>
            {memberAvatars.length > 0 && (
              <div className={styles.memberAvatars}>
                {memberAvatars.map((url, index) => (
                  <img
                    key={index}
                    src={url}
                    alt={`Subscriber ${index + 1}`}
                    className={styles.memberPic}
                  />
                ))}
              </div>
            )}

            <div className={styles.footerText}>
              <span>انضم لـ <span className="fw-bold text-white">10,000+ مصور</span></span>
              <span className={styles.separator}>•</span>
              <span>بدون إزعاج</span>
              <span className={styles.separator}>•</span>
              <span>إلغاء الاشتراك في أي وقت</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Subscribe;
