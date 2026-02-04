import styles from "./InsertList.module.css";
import HotelCard from './../HotelCard/HotelCard';
export default function InsertList() {
  const hotels = [
    {
      imgUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      location: "Jaipur, Rajasthan",
      hotelName: "The Royal Palace",
      ratings: 4.5,
      charge: 3500,
    },
    {
      imgUrl: "https://images.unsplash.com/photo-1566073771259-6a8506099945",
      location: "Goa, India",
      hotelName: "Seaside Resort",
      ratings: 4.8,
      charge: 5200,
    },
    {
      imgUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      location: "Manali, Himachal Pradesh",
      hotelName: "Snow View Retreat",
      ratings: 4.6,
      charge: 4100,
    },
    {
      imgUrl: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
      location: "Mumbai, Maharashtra",
      hotelName: "The City Crown",
      ratings: 4.4,
      charge: 4800,
    },
    {
      imgUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      location: "Udaipur, Rajasthan",
      hotelName: "Lakeview Haveli",
      ratings: 4.9,
      charge: 5600,
    },
    {
      imgUrl: "https://images.unsplash.com/photo-1606787366850-de6330128bfc",
      location: "Delhi, India",
      hotelName: "Urban Stay",
      ratings: 4.2,
      charge: 3200,
    },
    {
      imgUrl: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
      location: "Shimla, Himachal Pradesh",
      hotelName: "Mountain Bliss Hotel",
      ratings: 4.7,
      charge: 4500,
    },
    {
      imgUrl: "https://images.unsplash.com/photo-1611892440504-42a792e24d32",
      location: "Kerala, India",
      hotelName: "Palm Grove Retreat",
      ratings: 4.8,
      charge: 5300,
    },
    {
      imgUrl: "https://images.unsplash.com/photo-1611892440504-42a792e24d32",
      location: "Agra, Uttar Pradesh",
      hotelName: "Taj Heritage Inn",
      ratings: 4.3,
      charge: 3800,
    },
    {
      imgUrl: "https://images.unsplash.com/photo-1611892440504-42a792e24d32",
      location: "Bangalore, Karnataka",
      hotelName: "Tech City Suites",
      ratings: 4.5,
      charge: 4700,
    },
  ];
  return(
    <div className={styles.hotelList}>
        {hotels.map((hotel) => {
            return <HotelCard hotelname={hotel.hotelName} imgUrl = {hotel.imgUrl} hotelName={hotel.hotelName} location={hotel.location} ratings={hotel.ratings} charge={hotel.charge} ></HotelCard>
        })}
    </div>
  );
}
