import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext.jsx';
import styles from './ProfilePage.module.css';

function ProfilePage() {
  const { email, token, isAuthenticated } = useAuth();

  const [todoStats, setTodoStats] = useState({
    total: 0,
    completed: 0,
    active: 0,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchTodoStats() {
      if (!token) return;

      try {
        setLoading(true);
        setError('');

        const options = {
          method: 'GET',
          headers: { 'X-CSRF-TOKEN': token },
          credentials: 'include',
        };

        const response = await fetch('/api/tasks', options);

        if (response.status === 401) {
          throw new Error('Unauthorized');
        }

        if (!response.ok) {
          throw new Error('Failed to fetch todos');
        }

        const todos = await response.json();

        // Calculate statistics
        const total = todos.tasks.length;
        const completed = todos.tasks.filter(
          (todo) => todo.isCompleted
        ).length;
        const active = total - completed;

        setTodoStats({ total, completed, active });

      } catch (err) {
        setError(`Error loading statistics: ${err.message}`);
      } finally {
        setLoading(false);
      }
    }

    fetchTodoStats();
  }, [token]);

  return (
    <div className={styles.profilePage}>
      <h2>User Profile</h2>

      <section>
        <h3>Account Information</h3>
        <p>Email: {email}</p>
        <p>
          Status: {isAuthenticated ? 'Authenticated' : 'Not Authenticated'}
        </p>
      </section>

      <section>
        <h3>Todo Statistics</h3>

        {loading ? (
          <p className={styles.loading} role="status">
            Loading statistics...
          </p>
        ) : error ? (
          <p role="alert">{error}</p>
        ) : (
          <>
            <p>Total Todos: {todoStats.total}</p>
            <p>Completed Todos: {todoStats.completed}</p>
            <p>Active Todos: {todoStats.active}</p>

            {todoStats.total > 0 && (
              <p>
                Completion Percentage:{' '}
                {Math.round(
                  (todoStats.completed / todoStats.total) * 100
                )}%
              </p>
            )}
          </>
        )}
      </section>
    </div>
  );
}

export default ProfilePage;
