import React from 'react';
import styles from './index.module.scss';

const Footer = () => {
  return (
    <div className={styles.footer}>
      <div className={styles.textIcons}>
        <div className={styles.logoTextIcon}>
          <div className={styles.logo}>
            <img src="/images/mkmu3iv3-9t7j29k.svg" className={styles.check11} alt="logo" />
            <p className={styles.job}>Job&nbsp;</p>
          </div>
          <p className={styles.quisEnimPellentesque}>
            Quis enim pellentesque viverra tellus eget malesuada facilisis. Congue
            nibh vivamus aliquet nunc mauris dui nullam et.
          </p>
        </div>
        <div className={styles.text2}>
          <p className={styles.company}>Company</p>
          <div className={styles.text}>
            <p className={styles.aboutUs}>About Us</p>
            <p className={styles.aboutUs}>Our Team</p>
            <p className={styles.aboutUs}>Partners</p>
            <p className={styles.aboutUs}>For Candidates</p>
            <p className={styles.aboutUs}>For Employers</p>
          </div>
        </div>
        <div className={styles.text4}>
          <p className={styles.company}>Job Categories</p>
          <div className={styles.text3}>
            <p className={styles.telecomunications}>Telecomunications</p>
            <p className={styles.telecomunications}>Hotels & Tourism</p>
            <p className={styles.telecomunications}>Construction</p>
            <p className={styles.telecomunications}>Education</p>
            <p className={styles.telecomunications}>Financial Services</p>
          </div>
        </div>
        <div className={styles.textInputButton}>
          <p className={styles.company}>Newsletter</p>
          <p className={styles.euNuncPretiumVitaePl}>
            Eu nunc pretium vitae platea. Non netus elementum vulputate&nbsp;
          </p>
          <div className={styles.input}>
            <p className={styles.emailAddress}>Email Address</p>
          </div>
          <div className={styles.button}>
            <p className={styles.subscribeNow}>Subscribe now</p>
          </div>
        </div>
      </div>
      <div className={styles.text6}>
        <p className={styles.aCopyrightJobPortal2}>
          &nbsp;© Copyright Job Portal&nbsp;&nbsp;2024. Designed by Figma.guru
        </p>
        <div className={styles.text5}>
          <p className={styles.privacyPolicy}>Privacy Policy</p>
          <p className={styles.privacyPolicy}>Terms & Conditions</p>
        </div>
      </div>
    </div>
  );
}

export default Footer;
