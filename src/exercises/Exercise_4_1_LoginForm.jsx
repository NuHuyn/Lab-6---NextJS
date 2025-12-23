import "../styles/pinkTheme.css";

export default function Exercise_4_1_LoginForm() {
  const handleSubmit = e => {
    e.preventDefault();
    alert("Welcome back!");
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <h2>Exercise 4.1 – Login Form</h2>
      <input placeholder="Email" />
      <input placeholder="Password" type="password" />
      <button type="submit">Login</button>
    </form>
  );
}
