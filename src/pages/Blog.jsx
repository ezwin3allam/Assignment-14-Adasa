import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styles from './assets/blog.module.css';

const Blog = ({ data }) => {
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [displayMode, setDisplayMode] = useState('grid');
  const [activePage, setActivePage] = useState(1);
  const postsPerPage = 6;

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryFromUrl = params.get('category');
    setActiveCategory(categoryFromUrl || 'الكل');
    setActivePage(1);
  }, [location.search]);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setActivePage(1);
  };

  const handleSearchInput = (e) => {
    setSearchTerm(e.target.value);
    setActivePage(1);
  };

  const resetFilters = () => {
    setActiveCategory('الكل');
    setSearchTerm('');
    setActivePage(1);
  };

  const filteredPosts = data && data.posts
    ? data.posts.filter((post) => {
        const matchesCategory = activeCategory === 'الكل' || post.category === activeCategory;
        const matchesSearch =
          post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesCategory && matchesSearch;
      })
    : [];

  const lastIndex = activePage * postsPerPage;
  const firstIndex = lastIndex - postsPerPage;
  const visiblePosts = filteredPosts.slice(firstIndex, lastIndex);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  const categoryList = data && data.categories
    ? ['الكل', ...data.categories.map(cat => cat.name)]
    : ['الكل'];

  return (
    <main className={styles.blogPage}>
      <div className={styles.topSection}>
        <div className={styles.gridBg}></div>
        <div className={styles.glowA}></div>
        <div className={styles.glowB}></div>
        <div className={styles.topContent}>
          <div className={styles.topLabel}>
            <span className={styles.dotMark}></span>
            <i className="fa-solid fa-pen-nib ms-2"></i>
            مدونتنا
          </div>
          <h1 className={styles.pageTitle}>
            استكشف <span className={styles.colorText}>مقالاتنا</span>
          </h1>
          <p className={styles.pageDesc}>
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </p>
        </div>
      </div>

      <div className={styles.filterBar}>
        <div className="container">
          <div className={styles.filterControls}>
            <div className={styles.searchArea}>
              <input
                type="text"
                placeholder="ابحث في المقالات..."
                className={styles.searchField}
                value={searchTerm}
                onChange={handleSearchInput}
              />
              <i className={`fa-solid fa-magnifying-glass ${styles.searchMark}`}></i>
            </div>

            <div className={styles.catFilters}>
              {categoryList.map((cat, index) => (
                <button
                  key={index}
                  className={`${styles.catBtn} ${activeCategory === cat ? styles.selectedCat : ''}`}
                  onClick={() => handleCategoryChange(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
          <p className={styles.postCount}>
            عرض <span className="fw-bold text-white">{filteredPosts.length}</span> مقالات
            {activeCategory !== 'الكل' && (
              <> في <span className={styles.catHighlight}>{activeCategory}</span></>
            )}
          </p>

          <div className="d-flex align-items-center gap-3">
            {activeCategory !== 'الكل' && (
              <button onClick={resetFilters} className={styles.resetBtn}>
                <i className="fa-solid fa-xmark ms-1"></i>
                مسح الفلاتر
              </button>
            )}

            <div className={styles.viewSwitch}>
              <button
                className={`${styles.switchBtn} ${displayMode === 'grid' ? styles.activeSwitch : ''}`}
                onClick={() => setDisplayMode('grid')}
                title="عرض شبكي"
              >
                <i className="fa-solid fa-border-all"></i>
              </button>
              <button
                className={`${styles.switchBtn} ${displayMode === 'list' ? styles.activeSwitch : ''}`}
                onClick={() => setDisplayMode('list')}
                title="عرض قائمة"
              >
                <i className="fa-solid fa-list"></i>
              </button>
            </div>
          </div>
        </div>

        <div className={displayMode === 'grid' ? 'row g-4' : 'd-flex flex-column gap-4'}>
          {visiblePosts.map((post) => (
            <div key={post.id} className={displayMode === 'grid' ? 'col-md-6 col-lg-4' : 'col-12'}>
              <article className={`${styles.blogCard} ${displayMode === 'list' ? styles.listMode : ''}`}>
                <Link to={`/blog/${post.slug}`} className={styles.blogLink}>
                  <div className={displayMode === 'list' ? styles.blogImgBoxList : styles.blogImgBox}>
                    <img src={post.image} alt={post.title} className={styles.blogImg} />
                    <div className={styles.imgOverlay}></div>
                    <span className={styles.blogCatBadge}>{post.category}</span>
                  </div>

                  <div className={styles.blogContent}>
                    <div className={styles.blogMeta}>
                      <span><i className="fa-regular fa-clock ms-1"></i>{post.readTime}</span>
                      <span className={styles.metaDot}></span>
                      <span>{post.date}</span>
                    </div>

                    <h3 className={styles.blogTitle}>{post.title}</h3>
                    <p className={styles.blogDesc}>{post.excerpt}</p>

                    <div className={styles.blogCardFooter}>
                      <div className="d-flex align-items-center gap-2">
                        <img src={post.author.avatar} alt={post.author.name} className={styles.blogAuthorPic} />
                        <div className="d-flex flex-column">
                          <span className={styles.blogAuthorName}>{post.author.name}</span>
                          <span className={styles.blogAuthorRole}>{post.author.role}</span>
                        </div>
                      </div>
                      <div className={styles.blogArrow}>
                        <i className="fa-solid fa-arrow-left"></i>
                      </div>
                    </div>
                  </div>
                </Link>
              </article>
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className={styles.pagNav}>
            <button
              className={styles.pagBtn}
              onClick={() => setActivePage(prev => Math.max(prev - 1, 1))}
              disabled={activePage === 1}
            >
              <i className="fa-solid fa-chevron-right"></i>
            </button>

            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                className={`${styles.pagNum} ${activePage === i + 1 ? styles.currentPage : ''}`}
                onClick={() => setActivePage(i + 1)}
              >
                {i + 1}
              </button>
            ))}

            <button
              className={styles.pagBtn}
              onClick={() => setActivePage(prev => Math.min(prev + 1, totalPages))}
              disabled={activePage === totalPages}
            >
              <i className="fa-solid fa-chevron-left"></i>
            </button>
          </div>
        )}

        <p className="text-center text-secondary mt-3 small">
          صفحة {activePage} من {totalPages}
        </p>
      </div>
    </main>
  );
};

export default Blog;
