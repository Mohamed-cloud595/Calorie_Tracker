import { Link } from "react-router-dom";
import styles from "./LandingPage.module.css";
import calorieImg from "./calorie.png";

export function LandingPage() {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1>Calorie Tracker 🍎</h1>

        <p>Track your daily calories easily</p>

        <Link to="/track" className={styles.btn}>
          Start Tracking
        </Link>

        <img
          src={calorieImg}
          alt="Calories illustration"
          className={styles.image}
        />
      </div>
      <footer className={styles.footer}>
        <p>© 2026 Mohamed Tamer</p>
      </footer>
    </div>
  );
}
