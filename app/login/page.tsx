import { PageHero } from "@/components/PageHero";

export default function LoginPage() {
  return (
    <div className="page">
      <PageHero eyebrow="Login / Register" title="Access your account">
        <p>Use these forms for customer login, account creation, and future JWT session integration.</p>
      </PageHero>
      <section className="grid two">
        <form className="panel stack">
          <h2>Login</h2>
          <label className="field">
            <span>Email</span>
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label className="field">
            <span>Password</span>
            <input type="password" name="password" autoComplete="current-password" required />
          </label>
          <button className="button" type="button">
            Login
          </button>
        </form>
        <form className="panel stack">
          <h2>Register</h2>
          <label className="field">
            <span>Name</span>
            <input name="name" autoComplete="name" required />
          </label>
          <label className="field">
            <span>Email</span>
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label className="field">
            <span>Password</span>
            <input type="password" name="password" autoComplete="new-password" required />
          </label>
          <button className="button" type="button">
            Create account
          </button>
        </form>
      </section>
    </div>
  );
}
