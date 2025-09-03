"use client";

import Footer from "./ui/globals/Footer";
import NavBar from "./ui/globals/NavBar";

export default function ClientLayout({ children }) {
  return (
    <>
      <NavBar />
      {children}
      <Footer />
    </>
  );
}
