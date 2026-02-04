import styles from "./HotelCard.module.css";
export default function HotelCard({
  imgUrl,
  hotelname,
  location,
  ratings,
  charge,
}) {
  return (
    <div className={styles.hotelcard_container}>
      <img
        src={imgUrl}
        alt="hotel_image"
      />
      <div className={styles.heading}>
         <h3>{hotelname}</h3>
      </div>
     

      <div className={styles.Info}>
        <p>{location}<i class="fa-solid fa-location-dot"></i></p>
        <p>
          <span>${charge}/night</span>
           &nbsp; &nbsp; 
          <i class="fa-regular fa-star"></i>
          {ratings}
        </p>
      </div>
      
    </div>
  );
}
