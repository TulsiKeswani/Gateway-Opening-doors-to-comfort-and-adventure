import styles from "./ExploreCard.module.css";

export default function ExploreCard({img,heading,para}) {
  return (
      <div className={styles.exploreCard_container}>
            <div className={styles.img_container}>
                <img src={img} alt="Not Found" loading="lazy"/>
            </div>
            <div className={styles.details}>
                <h3>{heading}</h3>
                <p>{para}</p>
                <button >Explore Now <i class="fa-solid fa-arrow-right"></i></button>
            </div>
      </div>
  )
}
