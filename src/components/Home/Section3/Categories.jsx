import React from 'react';
import styles from './Categories.module.css';
import { Link } from 'react-router-dom';

const Categories = ({ data }) => {
  if (!data || !data.categories) return null;

  const allCategories = data.categories;

  const getCategoryIcon = (name) => {
    const iconMap = {
      'إضاءة': 'fa-solid fa-lightbulb',
      'بورتريه': 'fa-solid fa-user',
      'مناظر طبيعية': 'fa-solid fa-image',
      'تقنيات': 'fa-solid fa-sliders',
      'معدات': 'fa-solid fa-camera-retro',
    };
    return iconMap[name] || 'fa-solid fa-layer-group';
  };

  return (
    <section className={styles.catSection}>
      <div className="container">

        <div className="text-center mb-5">
          <div className={`d-inline-flex align-items-center ${styles.sectionTag}`}>
            <span className={styles.tagDot}></span>
            <span className={styles.tagDotMain}></span>
            <span>التصنيفات</span>
          </div>
          <h2 className={styles.catTitle}>استكشف حسب الموضوع</h2>
          <p className={styles.catSubtitle}>اعثر على محتوى مصمم حسب اهتماماتك</p>
        </div>

        <div className="row g-4 justify-content-start">
          {allCategories.map((cat, index) => (
            <div key={index} className="col-12 col-sm-6 col-lg-3">
              <Link to={`/blog?category=${cat.name}`} className={styles.catLink}>
                <div className={styles.categoryCard}>
                  <div className={styles.catBody}>
                    <div className={styles.catIcon}>
                      <i className={getCategoryIcon(cat.name)}></i>
                    </div>
                    <div className="mt-4">
                      <h3 className={styles.categoryName}>{cat.name}</h3>
                      <span className={styles.categoryCount}>{cat.count} مقالة</span>
                    </div>
                  </div>
                  <div className={styles.nextArrow}>
                    <i className="fa-solid fa-chevron-left"></i>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Categories;
