import React from "react";
import styles from "./Hero.module.css";

const Hero = () => {
  const stats = [
    { icon: "fa-regular fa-newspaper", value: "50+", label: "مقالة" },
    { icon: "fa-solid fa-users", value: "+10ألف", label: "قارئ" },
    { icon: "fa-regular fa-folder-open", value: "4", label: "تصنيفات" },
    { icon: "fa-solid fa-pen-nib", value: "6", label: "كاتب" },
  ];

  return (
    <section className={styles.heroWrapper}>
      <div className={styles.glow1}></div>
      <div className={styles.glow2}></div>
      <div className={styles.glow3}></div>

      <div className="container position-relative z-2">
        <div className="row justify-content-center text-center">
          <div className="col-lg-10 col-xl-8">
            <div className={`d-inline-flex align-items-center ${styles.tagBadge}`}>
              <span className={styles.dotSmall}></span>
              <span className={styles.dotPulse}></span>
              <span>مرحباً بك في عدسة</span>
            </div>

            <h1 className={styles.heading}>
              اكتشف <span className={styles.accentWord}>فن</span>
              <br />
              التصوير الفوتوغرافي
            </h1>

            <p className={styles.subheading}>
              انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.
            </p>

            <div className="d-flex flex-wrap justify-content-center gap-3 mt-4">
              <button className={styles.primaryBtn}>
                استكشف المقالات
                <i className={`fa-solid fa-arrow-left me-2 ${styles.arrowIcon}`}></i>
              </button>

              <button className={styles.secondaryBtn}>
                <i className="fa-regular fa-circle-question ms-2"></i>
                اعرف المزيد
              </button>
            </div>

            <div className="row mt-5 g-3 justify-content-center">
              {stats.map((stat, idx) => (
                <div key={idx} className="col-6 col-md-3">
                  <div className={styles.infoCard}>
                    <i className={`${stat.icon} ${styles.cardIcon}`}></i>
                    <h3 className={styles.cardNum}>{stat.value}</h3>
                    <span className={styles.cardTag}>{stat.label}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
