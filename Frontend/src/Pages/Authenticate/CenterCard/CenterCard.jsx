import styles from './CenterCard.module.css'

export default function CenterCard({children}) {
  return (
    <div className={styles.LoginForm}>
        {children}
    </div>
  )
}
