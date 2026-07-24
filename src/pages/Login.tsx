import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import type { Role } from "../contexts/AuthContext";
import styles from "../styles/pages.module.css";

import Logo from "../assets/logo.png";

import { UserCircle2, User, Lock, Eye, EyeOff } from "lucide-react";

export default function Login() {
  const [selectedRole, setSelectedRole] = useState<Role>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const { login } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedRole) {
      setError("Please select a role.");
      return;
    }

    if (!username.trim() || !password.trim()) {
      setError("Please enter Username and Password.");
      return;
    }

    setError("");

    login(username, selectedRole);

    navigate(from, { replace: true });
  };

  return (
    <div className={styles.loginPage}>
      {/* Decorative Shapes */}
      <div className={styles.shapeOne}></div>
      <div className={styles.shapeTwo}></div>
      <div className={styles.shapeThree}></div>
      <div className={styles.circleOne}></div>
      <div className={styles.circleTwo}></div>

      {/* LEFT SIDE */}
      <div className={styles.leftSection}>
        <img src={Logo} alt="Stackly" className={styles.logo} />

        <h1 className={styles.welcomeTitle}>Welcome!</h1>

        <div className={styles.line}></div>

        <p className={styles.description}>
          Workforce Analytics Platform provides real-time insights into employee
          performance, hiring, productivity, departments, workforce distribution
          and business intelligence through a modern interactive dashboard.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className={styles.rightSection}>
        <div className={styles.loginCard}>
          <h2 className={styles.cardTitle}>Sign In</h2>

          {error && <div className={styles.errorMessage}>{error}</div>}

          <form onSubmit={handleSubmit}>
            {/* Role */}

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Select Role</label>

              <div className={styles.inputWrapper}>
                {/* <UserCircle2 size={18} className={styles.inputIcon} /> */}

                <select
                  value={selectedRole || ""}
                  onChange={(e) => setSelectedRole(e.target.value as Role)}
                  className={styles.loginSelect}
                >
                  <option value="">Choose Role</option>

                  <option value="user">Standard User</option>

                  <option value="admin">Administrator</option>
                </select>
              </div>
            </div>

            {/* Username */}

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Username</label>

              <div className={styles.inputWrapper}>
                {/* <User size={18} className={styles.inputIcon} /> */}

                <input
                  type="text"
                  placeholder="Enter Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className={styles.formInput}
                />
              </div>
            </div>

            {/* Password */}

            <div className={styles.formGroup}>
              <label className={styles.formLabel}>Password</label>

              <div className={styles.inputWrapper}>
                {/* <Lock size={18} className={styles.inputIcon} /> */}

                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className={styles.formInput}
                />

                <button
                  type="button"
                  className={styles.passwordToggle}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button type="submit" className={styles.loginButton}>
              Sign In
            </button>
          </form>

          <div className={styles.footerText}>Workforce Analytics Dashboard</div>
        </div>
      </div>
    </div>
  );
}
