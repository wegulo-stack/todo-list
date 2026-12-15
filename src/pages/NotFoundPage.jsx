import { Link } from 'react-router';
import styles from './NotFoundPage.module.css';

function NotFoundPage() {
  return (
    <div className={styles.page}>
      <h2>404 - Page Not Found</h2>

      <p>The page you are looking for does not exist.</p>

      <nav>
        <ul className={styles.links}>
          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/todos">Todo List</Link>
          </li>

          <li>
            <Link to="/about">About</Link>
          </li>

          <li>
            <Link to="/login">Login</Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default NotFoundPage;
