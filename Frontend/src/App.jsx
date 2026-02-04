import "./App.css";
import LandingPage from "./pages/LandingPage/LandingPage";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import HotelView from "./pages/HotelView/HotelView";
import NotFound from "./pages/NotFound/NotFound";
import Navbar from "./Components/Shared/Navigation/Navigation";
import Footer from "./Components/Shared/Footer/Footer";
import BookHotel from "./Pages/BookHotel/BookHotel";
import AddHotel from "./Pages/AddHotel/AddHotel";
import HotelList from './Pages/AllHotelView/HotelList';
import Register from './Pages/Authenticate/Register/Register';
import ForgotPassword from './Pages/Authenticate/ForgotPassword/ForgotPassword';

function App() {
  return (
    <BrowserRouter>
      <Layout/>
    </BrowserRouter>
  );
}

function Layout() {
  const location = useLocation();
  const hideOnRoutes = ["/login"]; // yaha aur bhi routes add kar sakti ho

  const shouldHide = hideOnRoutes.includes(location.pathname);

  return (
    <>
      {!shouldHide && <Navbar />}
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route path="/hotelList" element={<HotelList />} />

        <Route path="/hotelView" element={<HotelView />} />

        <Route path="/authenticate" element={<Register />} />

        <Route path="/register/hotel" element={<AddHotel />} />

        <Route path="/authenticate/resetPassword" element={<ForgotPassword />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
      {!shouldHide && <Footer />}
    </>
  );
}
export default App;
