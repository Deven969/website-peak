import { useEffect, useState } from "react";
import Home from "./pages/Home";
import Login from "./pages/Login";

export default function App() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const ubah = () => setHash(window.location.hash);
    window.addEventListener("hashchange", ubah);
    return () => window.removeEventListener("hashchange", ubah);
  }, []);

  return hash === "#login" ? <Login /> : <Home />;
}