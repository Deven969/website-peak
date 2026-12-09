import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function SignUp() {
  const navigate = useNavigate();
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [konfirmasi, setKonfirmasi] = useState("");
  const [lihat, setLihat] = useState(false);
  const [error, setError] = useState("");

  const kirim = (e) => {
    e.preventDefault();
    if (password !== konfirmasi) {
      setError("Passwords do not match.");
      return;
    }
    setError("");
    alert(`Akun dicoba dibuat untuk: ${nama} (${email})`);
    navigate("/login");
  };

  return (
    <main className="login-page">
      <section className="login-left">
        <form className="login-box" onSubmit={kirim}>
          <Link to="/" className="back-link">Back</Link>
          <Link to="/" className="logo">Peak</Link>
          <h1>New here?<br />Create your Peak account.</h1>

          <button type="button" className="login-social">Sign up with Facebook</button>
          <button type="button" className="login-social">Sign up with Google</button>

          <div className="login-divider">Or sign up with e-mail</div>

          <label className="login-field">
            Full name
            <input type="text" value={nama}
              onChange={(e) => setNama(e.target.value)} required />
          </label>

          <label className="login-field">
            E-mail address
            <input type="email" value={email}
              onChange={(e) => setEmail(e.target.value)} required />
          </label>

          <label className="login-field">
            Password (min. 8 characters)
            <span className="login-password">
              <input type={lihat ? "text" : "password"} value={password}
                onChange={(e) => setPassword(e.target.value)} minLength={8} required />
              <button type="button" onClick={() => setLihat(!lihat)}>
                {lihat ? "Hide" : "Show"}
              </button>
            </span>
          </label>

          <label className="login-field">
            Confirm password
            <input type={lihat ? "text" : "password"} value={konfirmasi}
              onChange={(e) => setKonfirmasi(e.target.value)} required />
          </label>

          {error && <p className="login-error" role="alert">{error}</p>}

          <div className="login-row">
            <label><input type="checkbox" required /> I agree to the Terms of Service</label>
          </div>

          <button type="submit" className="login-submit">Create account</button>

          <p className="login-signup">
            Already have an account? <Link to="/login">Log in</Link>
          </p>
        </form>
      </section>

      <section className="login-right">
        <h2>Everything at one place</h2>
        <p>Find great products at great prices, fast and stress-free.</p>
        <img
          src={`${import.meta.env.BASE_URL}assets/img/products/dogi.jpg`}
          alt="Featured computer"
        />
      </section>
    </main>
  );
}