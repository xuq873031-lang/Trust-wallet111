import { PropsWithChildren } from "react";
import Navbar from "../components/Navbar";

const MainLayout = ({ children }: PropsWithChildren) => {
  return (
    <div className="app">
      <Navbar />
      <main className="container">{children}</main>
    </div>
  );
};

export default MainLayout;
