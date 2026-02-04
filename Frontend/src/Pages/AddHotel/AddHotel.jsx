import styles from "./AddHotel.module.css"
import HotelCard from './../../Components/HotelCard/HotelCard';
export default function AddHotel() {
  return (
    <div className={styles.addHotel_form}>
          <input type="text" placeholder="Enter Catchy Title" maxLength="30"/>
          <textarea name="" id="" placeholder="Enter Brief Descirpiton About Hotel"></textarea>
          <input type="text" placeholder="Enter Host Name" />
          <input type="file" placeholder="Upload Your Host Image"/>``
    </div>
  )
}
