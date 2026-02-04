import styles from "./Footer.module.css";
import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <div className={styles.Footer_Container}>
      <section className={styles.Section1}>
        <h1>Where comfort meets elegance, and every guest becomes family.</h1>
        <button>Book Your Room Now</button>
      </section>
      <hr />
      <section className={styles.section2}>
        <div className={styles.link_section}>
          <img src="/images/footer_logo.png" alt="logo" height="30px" />
          <div className={styles.footer_links}>
            <div>
              <i class="fa-brands fa-instagram"></i>
            </div>
            <div>
              <i class="fa-brands fa-facebook"></i>
            </div>
            <div>
              <i class="fa-brands fa-twitter"></i>
            </div>
          </div>
        </div>

        <div className={styles.complaintForm}>
            <p>Please Enter your Complaint Here</p>
            <input type="email" placeholder="Enter Your Email" />
            <textarea placeholder="Write your complaint here"></textarea>
            <button>Submit</button>
        </div>
      </section>
      <hr />
      <section className={styles.section3}>
        <p>
          Copyright &copy;2025 | &nbsp; GateWay | &nbsp; All Rights Reserved
        </p>
        <div className={styles.footer_links}>
          <Link>Terms And Conditions</Link>
          <Link>Privacy Policy</Link>
          <Link>Cookies Policy</Link>
        </div>
      </section>
    </div>
  );
}
