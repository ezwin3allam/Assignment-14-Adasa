import React from 'react';
import styles from './LatestArticles.module.css';
import { Link } from 'react-router-dom';

const LatestArticles = ({ data }) => {
  if (!data || !data.posts) return null;

  const recentPosts = [...data.posts]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  return (
    <section className={styles.latestSection}>
      <div className="container">

        <div className="d-flex justify-content-between align-items-end mb-5 flex-wrap gap-3">
          <div className="text-end ms-auto">
            <div className={`d-inline-flex align-items-center ${styles.freshTag}`}>
              <span className={styles.tagSpot}></span>
              <span className={styles.tagSpotMain}></span>
              <span>الأحدث</span>
            </div>
            <h2 className={styles.secHeading}>أحدث المقالات</h2>
            <p className={styles.secSubheading}>محتوى جديد طازج من المطبعة</p>
          </div>

          <Link to="/blog" className={styles.allPostsBtn}>
            عرض جميع المقالات
            <i className="fa-solid fa-arrow-left me-2"></i>
          </Link>
        </div>

        <div className="row g-4">
          {recentPosts.map((post) => (
            <Link to={`/blog/${post.slug}`} key={post.id} className="col-12 col-md-6 col-lg-4 text-decoration-none">
              <div className={styles.postBox}>

                <div className={styles.thumbWrapper}>
                  <img src={post.image} alt={post.title} className={styles.thumbImg} />
                  <span className={styles.catBadge}>{post.category}</span>
                </div>

                <div className={styles.postContent}>
                  <div className="d-flex justify-content-between align-items-center mb-3 text-secondary">
                    <span className={styles.postMeta}>
                      <i className="fa-regular fa-clock ms-1"></i> {post.readTime}
                    </span>
                    <span className={styles.postMeta}>• {post.date}</span>
                  </div>

                  <div className="mb-4">
                    <Link to={`/blog/${post.slug}`} className={styles.postTitleLink}>
                      <h3 className={styles.postHeading}>{post.title}</h3>
                    </Link>
                    <p className={styles.postDesc}>{post.excerpt}</p>
                  </div>

                  <div className="d-flex justify-content-between align-items-center mt-auto pt-3 border-top border-secondary border-opacity-10">
                    <div className="d-flex align-items-center gap-2">
                      <div className="text-end">
                        <span className={styles.authorTitle}>{post.author.name}</span>
                        <span className={styles.authorJob}>{post.author.role}</span>
                      </div>
                      <img src={post.author.avatar} alt={post.author.name} className={styles.authorPic} />
                    </div>

                    <Link to={`/blog/${post.slug}`} className={styles.goBtn}>
                      <i className="fa-solid fa-chevron-left"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LatestArticles;
