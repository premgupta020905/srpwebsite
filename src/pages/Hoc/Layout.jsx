import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import { Outlet } from "react-router-dom";
import ScrollToTop from "../../components/ScrollToTop";
import Breadcrumbs from "../../components/Breadcrumbs";

function Layout() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <Breadcrumbs />
      <Outlet />
      <Footer />
    </>
  );
}

export default Layout;
