import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MainLayout({ children }) {
  return (
    <>
      <Navbar />

      <main
        style={{
          minHeight: "calc(100vh-64px",
          padding: "20px",
          backgroundColor: "#f5f5f5",
        }}
      >
        {children}
      </main>
      
      <Footer/>
    </>
  );
}
