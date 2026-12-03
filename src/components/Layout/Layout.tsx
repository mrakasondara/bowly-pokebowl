import { Toaster } from "../ui/sonner";
import { Footer } from "./Footer";
import { Header } from "./Header/Header";

export const Layout = ({ children }: any) => {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Toaster position="top-right" />
      <Footer />
    </>
  );
};
