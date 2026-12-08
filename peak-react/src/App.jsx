import { useEffect, useState } from "react";
import Home from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";

export default function App() {
  const [hash, setHash] = useState(window.location.hash);

  useEffect(() => {
    const ubah = () => setHash(window.location.hash);
    window.addEventListener("hashchange", ubah);
    return () => window.removeEventListener("hashchange", ubah);
  }, []);

  if (hash === "#login") return <Login />;
  if (hash === "#signup") return <SignUp />;
  return <Home />;
}