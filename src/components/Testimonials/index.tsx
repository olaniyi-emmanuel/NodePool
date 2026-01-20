import React from 'react';
import styles from './index.module.scss';

const Testimonials = () => {
  return (
    <div className={styles.testimonials}>
      <div className={styles.text}>
        <p className={styles.testimonialsFromOurC}>
          Testimonials from Our Cuctomers
        </p>
        <p className={styles.atEuLobortisPretiumT}>
          At eu lobortis pretium tincidunt amet lacus ut aenean aliquet. Blandit a
          massa elementum id scelerisque rhoncus. Lectus dolor blandit massa pretium
          id ultrices phasellus tortor. Risus risus lectus augue justo lacus viverra
          sit. Ultricies purus dolor viverra mi laoreet at cursus justo. Ultrices
          purus diam egestas amet faucibus tempor blandit. Elit velit mauris aliquam
          est diam. Leo sagittis consectetur diam morbi erat aenean. Vulputate
          praesent congue faucibus in euismod feugiat euismod volutpat. Adipiscing
          risus amet phasellus imperdiet eget vel pulvinar. Risus in felis faucibus
          sit. Scelerisque consequat iaculis mauris amet vel felis id tincidunt
          nunc.
        </p>
      </div>
      <div className={styles.cards}>
        <div className={styles.card}>
          <div className={styles.starsText2}>
            <div className={styles.starsText}>
              <img src="/images/mkmu3lm5-397qg7t.svg" className={styles.stars} alt="stars" />
              <p className={styles.amazingServices}>Amazing services</p>
            </div>
            <p className={styles.metusFaucibusSedTurp}>
              Metus faucibus sed turpis lectus feugiat tincidunt. Rhoncus sed
              tristique in dolor. Mus etiam et vestibulum venenatis&nbsp;
            </p>
          </div>
          <div className={styles.avatarText}>
            <img src="/images/mkmu3lmj-esmjk7m.png" className={styles.avatar} alt="avatar" />
            <div className={styles.text2}>
              <p className={styles.marcoKihn}>Marco Kihn</p>
              <p className={styles.happyClient}>Happy Client</p>
            </div>
          </div>
          <img src="/images/mkmu3lm6-wwv5jvc.svg" className={styles.quotes} alt="quotes" />
        </div>
        <div className={styles.card2}>
          <div className={styles.starsText4}>
            <div className={styles.starsText3}>
              <img src="/images/mkmu3lm5-397qg7t.svg" className={styles.stars} alt="stars" />
              <p className={styles.amazingServices}>Everything simple&nbsp;</p>
            </div>
            <p className={styles.metusFaucibusSedTurp}>
              Mus etiam et vestibulum venenatis viverra ut. Elit morbi bibendum
              ullamcorper <br />
              augue faucibus
            </p>
          </div>
          <div className={styles.avatarText2}>
            <img src="/images/mkmu3lmj-k9dllce.png" className={styles.avatar} alt="avatar" />
            <div className={styles.text2}>
              <p className={styles.marcoKihn}>Kristin Hester</p>
              <p className={styles.happyClient}>Happy Client</p>
            </div>
          </div>
          <img src="/images/mkmu3lm6-wwv5jvc.svg" className={styles.quotes} alt="quotes" />
        </div>
        <div className={styles.card3}>
          <div className={styles.starsText6}>
            <div className={styles.starsText5}>
              <img src="/images/mkmu3lm5-397qg7t.svg" className={styles.stars} alt="stars" />
              <p className={styles.amazingServices}>Awesome, thank you!</p>
            </div>
            <p className={styles.metusFaucibusSedTurp}>
              Rhoncus sed tristique in dolor. Mus etiam et vestibulum venenatis
              viverra ut. Elit morbi bibendum ullamcorper augue faucibus. Nulla et
              tempor montes
            </p>
          </div>
          <div className={styles.avatarText2}>
            <img src="/images/mkmu3lmj-539waf8.png" className={styles.avatar} alt="avatar" />
            <div className={styles.text2}>
              <p className={styles.marcoKihn}>Zion Cisneros</p>
              <p className={styles.happyClient}>Happy Client</p>
            </div>
          </div>
          <img src="/images/mkmu3lm6-wwv5jvc.svg" className={styles.quotes} alt="quotes" />
        </div>
      </div>
    </div>
  );
}

export default Testimonials;
