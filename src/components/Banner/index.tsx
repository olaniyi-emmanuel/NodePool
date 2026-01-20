import React from 'react';
import styles from './index.module.scss';

const Banner = () => {
  return (
    <div className={styles.banner2}>
      <div className={styles.banner}>
        <div className={styles.imgs}>
          <img src="/images/mkmu3skk-pp0puvf.png" className={styles.img} alt="banner" />
          <img src="/images/mkmu3skk-1s9bc4l.png" className={styles.img2} alt="banner" />
          <img src="/images/mkmu3skk-skyc4ta.png" className={styles.img3} alt="banner" />
          <img src="/images/mkmu3skk-h09uiuv.png" className={styles.img4} alt="banner" />
          <img src="/images/mkmu3skk-zzel0hw.png" className={styles.img5} alt="banner" />
        </div>
        <div className={styles.autoWrapper}>
          <div className={styles.text}>
            <p className={styles.createABetterFutureF}>
              Create A Better <br />
              Future For Yourself
            </p>
            <p className={styles.atEuLobortisPretiumT}>
              At eu lobortis pretium tincidunt amet lacus ut aenean aliquet. <br />
              Blandit a massa elementum id scelerisque rhoncus
              <br />. Lectus dolor blandit massa pretium id ultrices phasellus
              tortor. Risus risus lectus augue justo lacus viverra sit. Ultricies
              purus dolor viverra mi laoreet at cursus justo. Ultrices purus diam
              egestas amet faucibus tempor blandit. Elit velit mauris aliquam est
              diam. Leo sagittis consectetur diam morbi erat aenean. Vulputate
              praesent congue faucibus in euismod feugiat euismod volutpat.
              Adipiscing risus amet phasellus imperdiet eget vel pulvinar. Risus in
              felis faucibus sit. Scelerisque consequat iaculis mauris amet vel
              felis id tincidunt nunc.
            </p>
          </div>
          <div className={styles.button}>
            <p className={styles.register}>Search Job</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Banner;
