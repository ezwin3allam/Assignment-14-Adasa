import React from 'react';
import { Link } from 'react-router-dom';
import styles from './assets/about.module.css';

const About = ({ data }) => {
  const teamMembers = [];
  const addedNames = new Set();

  if (data && data.posts) {
    data.posts.forEach(post => {
      if (!addedNames.has(post.author.name)) {
        addedNames.add(post.author.name);
        teamMembers.push(post.author);
      }
    });
  }

  return (
    <div className={styles.aboutPage} dir="rtl">

      <section className={styles.introSection}>
        <div className={styles.dotGrid}></div>
        <div className={`${styles.glowBlob} ${styles.blobTopLeft}`}></div>
        <div className={`${styles.glowBlob} ${styles.blobBottomRight}`}></div>

        <div className="container position-relative z-2 text-center">
          <div className={`d-inline-flex align-items-center ${styles.pageTag}`}>
            <span className={styles.tagSpot}></span>
            <span className={styles.tagSpotMain}></span>
            <span>من نحن</span>
          </div>

          <h1 className={styles.introTitle}>
            مهمتنا هي <span className={styles.highlighted}>الإعلام والإلهام</span>
          </h1>

          <p className={styles.introDesc}>
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.
          </p>

          <div className="row g-3 justify-content-center mt-5">
            <div className="col-6 col-md-3">
              <div className={styles.statCard}>
                <i className="fa-solid fa-users text-orange mb-2 fs-4"></i>
                <div className={styles.statFig}>+2مليون</div>
                <div className={styles.statCaption}>قارئ شهرياً</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className={styles.statCard}>
                <i className="fa-solid fa-newspaper text-orange mb-2 fs-4"></i>
                <div className={styles.statFig}>+500</div>
                <div className={styles.statCaption}>مقالة منشورة</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className={styles.statCard}>
                <i className="fa-solid fa-pen-nib text-orange mb-2 fs-4"></i>
                <div className={styles.statFig}>+50</div>
                <div className={styles.statCaption}>كاتب خبير</div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className={styles.statCard}>
                <i className="fa-solid fa-book-open text-orange mb-2 fs-4"></i>
                <div className={styles.statFig}>+15</div>
                <div className={styles.statCaption}>تصنيف</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.principlesSection}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className={styles.sectionTitle}>
              <span className={styles.decorBar}></span>
              قيمنا
              <span className={styles.decorBarEnd}></span>
            </h2>
            <p className={styles.sectionNote}>المبادئ التي توجه كل ما نقوم بإنشائه</p>
          </div>

          <div className="row g-4">
            <div className="col-md-6 col-lg-3">
              <div className={styles.principleCard}>
                <div className={styles.glowEffect1}></div>
                <i className="fa-solid fa-bullseye text-orange fs-1 mb-4 d-block"></i>
                <h3 className={styles.principleTitle}>الجودة أولاً</h3>
                <p className={styles.principleText}>محتوى مدروس ومكتوب بخبرة</p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className={styles.principleCard}>
                <div className={styles.glowEffect2}></div>
                <i className="fa-solid fa-bolt text-orange fs-1 mb-4 d-block"></i>
                <h3 className={styles.principleTitle}>تركيز عملي</h3>
                <p className={styles.principleText}>أمثلة واقعية يمكنك تطبيقها اليوم</p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className={styles.principleCard}>
                <div className={styles.glowEffect1}></div>
                <i className="fa-solid fa-handshake text-orange fs-1 mb-4 d-block"></i>
                <h3 className={styles.principleTitle}>المجتمع</h3>
                <p className={styles.principleText}>تعلم مع آلاف المصورين</p>
              </div>
            </div>

            <div className="col-md-6 col-lg-3">
              <div className={styles.principleCard}>
                <div className={styles.glowEffect2}></div>
                <i className="fa-solid fa-arrows-rotate text-orange fs-1 mb-4 d-block"></i>
                <h3 className={styles.principleTitle}>دائماً محدث</h3>
                <p className={styles.principleText}>أحدث الاتجاهات وأفضل الممارسات</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.writersSection}>
        <div className="container">
          <div className="text-center mb-5">
            <span className={styles.smallLabel}>فريقنا</span>
            <h2 className={styles.writersTitle}>تعرف على كتابنا</h2>
            <p className={styles.sectionNote}>فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.</p>
          </div>

          <div className="row g-4">
            {teamMembers.map((member, index) => (
              <div key={index} className="col-sm-6 col-lg-4">
                <div className={styles.writerCard}>
                  <div className="position-relative d-inline-block mb-3">
                    <img src={member.avatar} alt={member.name} className={styles.writerAvatar} />
                    <div className={styles.checkMark}>
                      <i className="fa-solid fa-check text-white" style={{ fontSize: '0.7rem' }}></i>
                    </div>
                  </div>
                  <h3 className={styles.writerName}>{member.name}</h3>
                  <p className={styles.writerRole}>{member.role}</p>

                  <div className="d-flex justify-content-center gap-2 mt-3">
                    <a href="#" className={styles.twitterBtn}><i className="fa-brands fa-x-twitter"></i></a>
                    <a href="#" className={styles.linkedinBtn}><i className="fa-brands fa-linkedin-in"></i></a>
                    <a href="#" className={styles.facebookBtn}><i className="fa-brands fa-facebook-f"></i></a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.contactSection}>
        <div className={styles.ctaBlob1}></div>
        <div className={styles.ctaBlob2}></div>

        <div className="container position-relative z-2 text-center">
          <h2 className={styles.contactTitle}>لديك أسئلة؟ دعنا نتحدث!</h2>
          <p className={styles.contactDesc}>
            نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد فقط إلقاء التحية، لا تتردد في التواصل.
          </p>
          <div className="d-flex flex-column flex-sm-row justify-content-center gap-3">
            <a href="mailto:hello@adasah.com" className={styles.contactBtn}>
              <i className="fa-regular fa-envelope me-2"></i>
              تواصل معنا
            </a>
            <Link to="/blog" className={styles.browseBtn}>
              تصفح المقالات
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
