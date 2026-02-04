import styles from "./MainPage.module.css";
import InsertCards from "./InsertServiceCards";
import IntroSection from "./IntroSection/IntroSection";
import ExploreCard from "./ExploreCard/ExploreCard";
import { useNavigate } from "react-router-dom";
import InsertExploreCards from "./InsertExploreCards";
import InsertList from './../../../Components/InsertList/InsertList';
export default function MainPage() {
  const navigate = useNavigate();
  return (
    <main className={styles.mainContainer}>
      {/* banner section */}
      <div className={styles.bannerContainer}>
        <button
          className={styles.btn}
          onClick={() => navigate("/authenticate?value=1")}
        >
          Register Now <i class="fa-solid fa-arrow-right"></i>
        </button>
      </div>

      {/* Service Section */}
      <div className={styles.serviceContainer}>
        {/* Intro */}
        <div className={styles.serviceIntro}>
          <IntroSection></IntroSection>
        </div>

        {/* Service cards */}
        <div className={styles.cardContainer}>
          <InsertCards></InsertCards>
        </div>
      </div>

      <div className={styles.exploreSection}>
        <h1>Explore More Things :)</h1>
        <div className={styles.explorecards} clas>
          <div className={styles.group}>
            <InsertExploreCards></InsertExploreCards>
          </div>

          <div aria-hidden className={styles.group}>
            <InsertExploreCards></InsertExploreCards>
          </div>
        </div>
      </div>

      <div className={`${styles.trending} ${styles.exploreSection}`}>
          <h1>Top Hotels You Can’t Miss This Season :)</h1>

          <div className={styles.Trending_hotels}>
                    <InsertList></InsertList>   {/* // for demo only */}
          </div>
      </div>
    </main>
  );
}
