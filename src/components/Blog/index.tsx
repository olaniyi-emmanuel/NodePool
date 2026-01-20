import React from 'react';
import styles from './index.module.scss';

const Blog = () => {
  return (
    <div className={styles.blog}>
      <div className={styles.frame675679954}>
        <div className={styles.text}>
          <p className={styles.newsAndBlog}>News and Blog</p>
          <p className={styles.metusFaucibusSedTurp}>
            Metus faucibus sed turpis lectus feugiat tincidunt. Rhoncus sed
            tristique in dolor
          </p>
        </div>
        <p className={styles.viewAll}>View all</p>
      </div>
      <div className={styles.cards}>
        <div className={styles.card}>
          <div className={styles.imgBadge}>
            <div className={styles.badge}>
              <p className={styles.news}>News</p>
            </div>
          </div>
          <div className={styles.textIcon2}>
            <div className={styles.text2}>
              <p className={styles.a30March2024}>30 March 2024</p>
              <p className={styles.revitalizingWorkplac}>
                Revitalizing Workplace Morale: Innovative Tactics for Boosting
                Employee Engagement in 2024
              </p>
            </div>
            <div className={styles.textIcon}>
              <p className={styles.readMore}>Read more</p>
              <img
                src="/images/mkmu3njy-boqesoh.svg"
                className={styles.arrowRight}
                alt="arrow"
              />
            </div>
          </div>
        </div>
        <div className={styles.card2}>
          <div className={styles.imgBadge2}>
            <div className={styles.badge}>
              <p className={styles.news}>Blog</p>
            </div>
          </div>
          <div className={styles.textIcon2}>
            <div className={styles.text2}>
              <p className={styles.a30March2024}>30 March 2024</p>
              <p className={styles.revitalizingWorkplac}>
                How to avoid the top six most common job interview mistakes
              </p>
            </div>
            <div className={styles.textIcon}>
              <p className={styles.readMore}>Read more</p>
              <img
                src="/images/mkmu3njz-ues27zl.svg"
                className={styles.arrowRight}
                alt="arrow"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Blog;
