import React from 'react';
import styles from './index.module.scss';

const Hero = () => {
  return (
    <div className={styles.hero}>
      <div className={styles.header}>
        <div className={styles.logo}>
          <img src="/images/mkmu3sme-v2w8h1e.svg" className={styles.check11} alt="logo" />
          <p className={styles.jobPortal}>Job Portal&nbsp;&nbsp;</p>
        </div>
        <div className={styles.menu}>
          <p className={styles.home}>Home</p>
          <p className={styles.jobs}>Jobs</p>
          <p className={styles.jobs}>About Us</p>
          <p className={styles.jobs}>Contact Us</p>
        </div>
        <div className={styles.buttons}>
          <p className={styles.login}>Login</p>
          <div className={styles.button}>
            <p className={styles.register}>Register</p>
          </div>
        </div>
      </div>
      <div className={styles.textInputsIcons}>
        <div className={styles.textInputs}>
          <div className={styles.text}>
            <p className={styles.findYourDreamJobToda}>
              Find Your Dream Job Today!
            </p>
            <p className={styles.connectingTalentWith}>
              Connecting Talent with Opportunity: Your Gateway to Career Success
            </p>
          </div>
          <div className={styles.search2}>
            <div className={styles.textIcons}>
              <div className={styles.text2}>
                <p className={styles.jobTitleOrCompany}>Job Title or Company</p>
              </div>
              <div className={styles.textIcon}>
                <p className={styles.jobTitleOrCompany}>Select Location</p>
                <img
                  src="/images/mkmu3sme-626bytr.svg"
                  className={styles.chevronDown}
                  alt="chevron"
                />
              </div>
              <div className={styles.textIcon2}>
                <p className={styles.jobTitleOrCompany}>Select Category</p>
                <img
                  src="/images/mkmu3sme-626bytr.svg"
                  className={styles.chevronDown}
                  alt="chevron"
                />
              </div>
            </div>
            <div className={styles.button2}>
              <img src="/images/mkmu3sme-wpuljj9.svg" className={styles.search} alt="search" />
              <p className={styles.searchJob}>Search Job</p>
            </div>
          </div>
        </div>
        <div className={styles.iconsText}>
          <div className={styles.iconText}>
            <div className={styles.iconBg}>
              <img src="/images/mkmu3sme-rkwjvr2.svg" className={styles.check11} alt="jobs" />
            </div>
            <div className={styles.text3}>
              <p className={styles.a25850}>25,850</p>
              <p className={styles.jobs2}>Jobs</p>
            </div>
          </div>
          <div className={styles.iconText2}>
            <img src="/images/mkmu3smf-1c91wrb.svg" className={styles.iconBg2} alt="candidates" />
            <div className={styles.text3}>
              <p className={styles.a25850}>10,250</p>
              <p className={styles.jobs2}>Candidates</p>
            </div>
          </div>
          <div className={styles.iconText}>
            <div className={styles.iconBg}>
              <img src="/images/mkmu3smf-4jvoy9a.svg" className={styles.check11} alt="companies" />
            </div>
            <div className={styles.text3}>
              <p className={styles.a25850}>18,400</p>
              <p className={styles.jobs2}>Companies</p>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.logos2}>
        <img src="/images/mkmu3smf-lh2pf9m.svg" className={styles.logo2} alt="logo1" />
        <img src="/images/mkmu3smf-4fhptjf.svg" className={styles.logos} alt="logo2" />
        <img src="/images/mkmu3smf-k40dx8l.svg" className={styles.logo3} alt="logo3" />
        <img src="/images/mkmu3smf-f960r6n.svg" className={styles.logo4} alt="logo4" />
        <img src="/images/mkmu3smf-fziqx8z.svg" className={styles.logo5} alt="logo5" />
      </div>
    </div>
  );
}

export default Hero;
