import { Link } from "react-router-dom";
import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [lihat, setLihat] = useState(false);

  const kirim = (e) => {
    e.preventDefault();
    alert(`Login dicoba dengan email: ${email}`);
  };

  return (
    <main className="login-page">
      <section className="login-left">
        <form className="login-box" onSubmit={kirim}>
          <Link to="/" className="back-link">Back</Link>
          <Link to="/" className="logo">Peak</Link>
          <h1>Good to see you again!<br />Log in to Peak.</h1>

          <button type="button" className="login-social">Log in with Facebook</button>
          <button type="button" className="login-social">Log in with Google</button>

          <div className="login-divider">Or log in with e-mail</div>

          <label className="login-field">
            E-mail address
            <input type="email" value={email}
              onChange={(e) => setEmail(e.target.value)} required />
          </label>

          <label className="login-field">
            Password
            <span className="login-password">
              <input type={lihat ? "text" : "password"} value={password}
                onChange={(e) => setPassword(e.target.value)} required />
              <button type="button" onClick={() => setLihat(!lihat)}>
                {lihat ? "Hide" : "Show"}
              </button>
            </span>
          </label>

          <div className="login-row">
            <label><input type="checkbox" /> Remember me</label>
            <Link to="/login">Forgot password?</Link>
          </div>

          <button type="submit" className="login-submit">Sign in</button>

          <p className="login-signup">
            Don't have an account? <Link to="/signup">Sign up</Link>
          </p>
        </form>
      </section>

      <section className="login-right">
        <h2>Everything at one place</h2>
        <p>Find great products at great prices, fast and stress-free.</p>
        <img
          src={`${import.meta.env.BASE_URL}assets/img/products/Cetak Biru Teknis Laptop.png`}
          alt="Featured computer"
        />
      </section>
    </main>
  );
}