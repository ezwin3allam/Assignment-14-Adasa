import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './assets/blogPost.module.css';

const BlogPost = ({ data }) => {
  const location = useLocation();
  const [article, setArticle] = useState(null);
  const [similarPosts, setSimilarPosts] = useState([]);

  useEffect(() => {
    const segments = location.pathname.split('/');
    const currentSlug = segments[segments.length - 1];

    if (data && data.posts) {
      const found = data.posts.find(p => p.slug === currentSlug);
      if (found) {
        setArticle(found);
        const related = data.posts
          .filter(p => p.category === found.category && p.id !== found.id)
          .slice(0, 3);
        setSimilarPosts(related);
      }
    }
  }, [data, location.pathname]);

  if (!article) return <div className="text-white text-center py-20">جاري التحميل...</div>;

  const renderContent = (content) => {
    return content.split('\n\n').map((block, index) => {
      if (block.startsWith('## ')) {
        return (
          <h2 key={index} id={`section-${index}`} className={styles.bodyHeading}>
            <span className={styles.headingIcon}>
              <i className="fa-solid fa-camera"></i>
            </span>
            {block.replace('## ', '')}
          </h2>
        );
      }
      return <p key={index} className={styles.bodyText}>{block}</p>;
    });
  };

  return (
    <main className={styles.postPage}>
      <article className={styles.articleContainer}>

        <div className={styles.postHero}>
          <img src={article.image} alt={article.title} className={styles.postHeroImg} />
          <div className={styles.overlayBottom}></div>
          <div className={styles.overlayLeft}></div>

          <div className={styles.breadcrumbs}>
            <nav className={styles.breadcrumbBar}>
              <Link to="/" className={styles.crumbLink}><i className="fa-solid fa-home"></i></Link>
              <i className="fa-solid fa-chevron-left text-white/30 text-xs mx-2" style={{ fontSize: '10px', opacity: 0.5 }}></i>
              <Link to="/blog" className={styles.crumbLink}>المدونة</Link>
              <i className="fa-solid fa-chevron-left text-white/30 text-xs mx-2" style={{ fontSize: '10px', opacity: 0.5 }}></i>
              <span className={styles.crumbCurrent}>{article.category}</span>
            </nav>
          </div>

          <div className={styles.heroInfo}>
            <div className="container">
              <div className="d-flex flex-wrap align-items-center gap-3 mb-4">
                <Link to={`/blog?category=${article.category}`} className={styles.categoryTag}>
                  {article.category}
                </Link>
                <div className={styles.postMetaBar}>
                  <span><i className="fa-regular fa-calendar ms-2"></i>{article.date}</span>
                  <span className={styles.metaSep}></span>
                  <span><i className="fa-regular fa-clock ms-2"></i>{article.readTime}</span>
                </div>
              </div>

              <h1 className={styles.postTitle}>{article.title}</h1>

              <div className={styles.writerBadge}>
                <img src={article.author.avatar} alt={article.author.name} className={styles.writerImg} />
                <div>
                  <p className={styles.writerName}>{article.author.name}</p>
                  <p className={styles.writerRole}>{article.author.role}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container py-5">
          <div className={styles.twoColLayout}>

            <div className={styles.mainCol}>
              <div className={styles.pullQuote}>
                <p>"{article.excerpt}"</p>
              </div>

              <div className={styles.articleBody}>
                {renderContent(article.content)}
              </div>

              <div className={styles.tagsList}>
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div className={styles.miniIcon}>
                    <i className="fa-solid fa-tags"></i>
                  </div>
                  <h3 className="fw-bold text-white m-0">الوسوم</h3>
                </div>
                <div className="d-flex flex-wrap gap-2">
                  {article.tags && article.tags.map((tag, idx) => (
                    <span key={idx} className={styles.tagChip}>#{tag}</span>
                  ))}
                </div>
              </div>

              <div className={styles.shareBox}>
                <div className="d-flex align-items-center justify-content-between flex-wrap gap-3">
                  <div className="d-flex align-items-center gap-3">
                    <div className={styles.miniIcon}>
                      <i className="fa-solid fa-share-nodes"></i>
                    </div>
                    <h3 className="fw-bold text-white m-0">شارك المقال</h3>
                  </div>
                  <div className="d-flex gap-2">
                    <button className={styles.shareBtn}><i className="fa-brands fa-x-twitter"></i></button>
                    <button className={styles.shareBtn}><i className="fa-brands fa-linkedin-in"></i></button>
                    <button className={styles.shareBtn}><i className="fa-brands fa-whatsapp"></i></button>
                    <button className={styles.shareBtn}><i className="fa-solid fa-link"></i></button>
                  </div>
                </div>
              </div>

              <div className={styles.writerBox}>
                <div className="d-flex flex-column flex-sm-row align-items-center align-items-sm-start gap-4">
                  <img src={article.author.avatar} alt={article.author.name} className={styles.writerBoxImg} />
                  <div className="text-center text-sm-end flex-grow-1">
                    <span className={styles.writerLabel}>كاتب المقال</span>
                    <h3 className={styles.writerBoxName}>{article.author.name}</h3>
                    <p className={styles.writerBoxRole}>{article.author.role}</p>
                    <p className={styles.writerBoxBio}>
                      مصور محترف شغوف بمشاركة المعرفة والخبرات في عالم التصوير الفوتوغرافي.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <aside className={styles.sideCol}>
              <div className={styles.stickyPanel}>

                <div className={styles.panelCard}>
                  <div className="d-flex align-items-center gap-3 mb-4">
                    <div className={styles.miniIcon}>
                      <i className="fa-solid fa-list"></i>
                    </div>
                    <h3 className="fw-bold text-white m-0">محتويات المقال</h3>
                  </div>
                  <nav className={styles.contentsNav}>
                    {article.content.split('\n\n').map((block, idx) => {
                      if (block.startsWith('## ')) {
                        return (
                          <a key={idx} href={`#section-${idx}`} className={styles.contentsLink}>
                            <span className={styles.contentsNum}>{idx + 1}</span>
                            <span>{block.replace('## ', '')}</span>
                          </a>
                        );
                      }
                      return null;
                    })}
                  </nav>
                </div>

                <div className={styles.panelCard}>
                  <div className="row g-3">
                    <div className="col-6 text-center">
                      <div className={styles.statBox}>
                        <i className="fa-regular fa-clock text-orange mb-2 fs-5"></i>
                        <p className="text-white fw-bold mb-0">{article.readTime}</p>
                        <p className="text-secondary small mb-0">وقت القراءة</p>
                      </div>
                    </div>
                    <div className="col-6 text-center">
                      <div className={styles.statBox}>
                        <i className="fa-regular fa-calendar text-orange mb-2 fs-5"></i>
                        <p className="text-white fw-bold mb-0">{article.date}</p>
                        <p className="text-secondary small mb-0">تاريخ النشر</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={styles.subCard}>
                  <div className="text-center">
                    <div className={styles.subIcon}>
                      <i className="fa-solid fa-envelope"></i>
                    </div>
                    <h3 className="fw-bold text-white mb-2">لا تفوّت جديدنا</h3>
                    <p className="text-secondary small mb-4">اشترك للحصول على أحدث المقالات</p>
                    <Link to="/blog" className={styles.subLink}>تصفح المزيد</Link>
                  </div>
                </div>

              </div>
            </aside>

          </div>
        </div>

        <div className={styles.moreSection}>
          <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-5">
              <div className="d-flex align-items-center gap-3">
                <span className={styles.medIcon}>
                  <i className="fa-solid fa-images"></i>
                </span>
                <div>
                  <h2 className="fw-bold text-white m-0">مقالات قد تعجبك</h2>
                  <p className="text-secondary m-0 small">استكشف المزيد من المحتوى المميز</p>
                </div>
              </div>
              <Link to="/blog" className={styles.viewMore}>
                عرض الكل <i className="fa-solid fa-arrow-left"></i>
              </Link>
            </div>

            <div className="row g-4">
              {similarPosts.map((item) => (
                <div key={item.id} className="col-md-6 col-lg-4">
                  <Link to={`/blog/${item.slug}`} className={styles.similarCard}>
                    <div className={styles.similarImgBox}>
                      <img src={item.image} alt={item.title} className={styles.similarImg} />
                      <div className={styles.similarOverlay}></div>
                      <span className={styles.similarTag}>{item.category}</span>
                    </div>
                    <div className={styles.similarBody}>
                      <h3 className={styles.similarTitle}>{item.title}</h3>
                      <div className={styles.similarMeta}>
                        <span className="d-flex align-items-center gap-2">
                          <img src={item.author.avatar} alt="" className={styles.similarAvatar} />
                          {item.author.name}
                        </span>
                        <span>{item.readTime}</span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

      </article>
    </main>
  );
};

export default BlogPost;
