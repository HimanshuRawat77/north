import React from "react";
import Navbar from "./components/Navbar";
import LeftMenu from "./components/LeftMenu";
import MainContent from "./components/MainContent";
import RightPanel from "./components/RightPanel";
import Footer from "./components/Footer";

export default function RootLayout({ children }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-grow flex">
        <LeftMenu />
        <main className="flex-grow">
          <MainContent>{children}</MainContent>
        </main>
        <RightPanel />
      </div>
      <Footer />
    </div>
  );
}
