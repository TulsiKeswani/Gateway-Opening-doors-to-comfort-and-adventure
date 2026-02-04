import styles from "./ServiceCard.module.css"
export default function ServiceCard({icon,para,heading}) {
  return (
    <div className={styles.card}>
        <div className={styles.iconContainer}>{icon}</div>
        <h1>{heading}</h1>
        <p>{para}</p>
    </div>
  )
}
