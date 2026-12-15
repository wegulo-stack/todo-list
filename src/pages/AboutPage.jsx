import styles from './AboutPage.module.css';

function AboutPage() {
  return (
    <div className={styles.about}>
      <h2>About My Todo List</h2>

      <p>
        My Todo List is an application that helps users
        organize and manage their daily tasks.
      </p>

      <section>
        <h3>App Features</h3>
        <ul>
          <li>Add new todos</li>
          <li>Edit existing todos</li>
          <li>Mark todos as completed</li>
          <li>Search and filter todos</li>
          <li>Sort todos by title or creation date</li>
          <li>User authentication</li>
        </ul>
      </section>

      <section>
        <h3>Technologies Used</h3>
        <ul>
          <li>React</li>
          <li>React Router</li>
          <li>Vite</li>
        </ul>
      </section>
    </div>
  );
}

export default AboutPage;
