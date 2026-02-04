import styles from "./Navigation.module.css";
import { useNavigate } from 'react-router-dom';

export default function Navigation() {
  const navigate = useNavigate();
  return (
    <header>
        <nav className={styles.navContainer}>
          <div className={styles.leftContainer}>
           
           <img src="/images/logo.png" alt="Image"/>
            <p onClick={() => navigate("/")}>Home</p>
            <p onClick={() => navigate("/about")}>about us</p>
            <p onClick={() => navigate("/wishlist")}>whishList</p>
            <p onClick={() => navigate("/hotelList")}>Hotels</p>
    
          </div>

          <div className={styles.searchBar}>
               <p>Hotel Name / Location / city / country</p>
               <i class="fa-solid fa-magnifying-glass"></i>
          </div>

          <div className={styles.rightContainer}>
            <p onClick={() => navigate("/register/hotel")}><i class="fa-solid fa-id-badge"></i>Be A Host</p>
            <button onClick={() => navigate("/authenticate?value=1")}>Signup<i class="fa-solid fa-user-plus"></i></button>
            <button style={{backgroundColor : "rgba(2, 6, 23, 0.9)"}} onClick={() => navigate("/authenticate?value=0")}>Login<i class="fa-solid fa-arrow-right-to-bracket"></i></button>
          </div>
        </nav>
    </header>
      
  )
}
