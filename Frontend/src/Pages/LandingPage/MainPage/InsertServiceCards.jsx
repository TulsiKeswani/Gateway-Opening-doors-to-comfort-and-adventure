import React from "react";
import ServiceCard from "./ServiceCard/ServiceCard";

const services = [
  {
    para: "Plans can change anytime, and we’ve got you covered. Enjoy flexible cancellations without any hidden charges or stress, making your booking worry-free.",
    icon: <i class="fa-regular fa-circle-xmark"></i>,
    heading: "Hassle-Free Cancellation",
  },
  {
    para: "Book with confidence! Our secure and encrypted payment system ensures that your transactions are safe, fast, and fully reliable.",
    icon: <i class="fa-solid fa-credit-card"></i>,
    heading: "Trusted Payments",
  },
  {
    para: "See what others have to say before you book. Honest reviews and ratings from real guests help you choose the perfect stay.",
    icon: <i class="fa-solid fa-star-half-stroke"></i>,
    heading: "Comments & Ratings",
  },
  {
    para: "Instantly compare multiple hotels on price, amenities, and ratings. Make smarter decisions and pick the best deal without spending hours searching.",
    icon: <i class="fa-solid fa-scale-balanced"></i>,
    heading: " Real-Time Comparison",
  },
   {
    para: "Explore top attractions around your stay on our interactive map. Find hotels close to restaurants, landmarks, and popular spots with ease.",
    icon: <i class="fa-solid fa-location-dot"></i>,
    heading: " Nearby Popular Locations",
  },
  {
    para: "Become a host or manage your property in real-time. Collect reviews, interact with guests, and showcase your hotel to a wider audience effortlessly.",
    icon: <i class="fa-regular fa-handshake"></i>,
    heading: "Host & Reviews",
  },
];
export default function InsertCards() {
  return (
    <>
      {services.map((service) => {
        console.log(service);
        return (
          <ServiceCard
            para={service.para}
            icon={service.icon}
            heading={service.heading}
          ></ServiceCard>
        );
      })}
    </>
  );
}
