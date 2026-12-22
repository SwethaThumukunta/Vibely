import { useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface LoginLocationState {
  successMessage?: string;
}

export function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const locationState = location.state as LoginLocationState | null;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [emailError, setEmailError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [formError, setFormError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    const nextEmailError = email.trim() ? "" : "Email is required.";
    const nextPasswordError = password ? "" : "Password is required.";
    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);
    setFormError("");

    if (nextEmailError || nextPasswordError) {
      return;
    }

    setIsLoading(true);
    try {
      await login(email, password);
      navigate("/home", { replace: true });
    } catch (error) {
      setFormError(
        error instanceof Error ? error.message : "Unable to log in. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-card" aria-labelledby="login-title">
        <Link className="brand" to="/login" aria-label="Vibely">
          vibely<span>.</span>
        </Link>
        <p className="eyebrow">WELCOME BACK</p>
        <h1 id="login-title">Log in to Vibely</h1>
        <p className="auth-intro">Pick up where your music takes you.</p>

        {locationState?.successMessage && (
          <p className="form-message success-message" role="status">
            {locationState.successMessage}
          </p>
        )}

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.currentTarget.value);
              setEmailError("");
              setFormError("");
            }}
            aria-invalid={Boolean(emailError)}
            aria-describedby={emailError ? "email-error" : undefined}
          />
          {emailError && <p className="field-error" id="email-error">{emailError}</p>}

          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(event) => {
              setPassword(event.currentTarget.value);
              setPasswordError("");
              setFormError("");
            }}
            aria-invalid={Boolean(passwordError)}
            aria-describedby={passwordError ? "password-error" : undefined}
          />
          {passwordError && <p className="field-error" id="password-error">{passwordError}</p>}

          {formError && <p className="form-message error-message" role="alert">{formError}</p>}
          <button className="primary-button" type="submit" disabled={isLoading}>
            {isLoading ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p className="auth-switch">
          New to Vibely? <Link to="/register">Create an account</Link>
        </p>
      </section>
    </main>
  );
}
