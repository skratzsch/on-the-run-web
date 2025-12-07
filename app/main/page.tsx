import Image from 'next/image';
import styles from './main.module.css';

export default function MainPage() {
  return (
    <div className={styles.background}>
      <header className={styles.header}>
        <div className={styles.logo}><Image src="/logo.png" alt="Logo" width={60} height={60} /></div>
        <nav className={styles.menu}>
          <a href="#">Home</a>
          <a href="#">Features</a>
          <a href="#">Pricing</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>
      </header>
      <main className={styles.content}>
        <h1>Willkommen auf der Hauptseite</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis euismod, urna eu tincidunt consectetur, nisi nisl aliquam enim, euismod dictum nisi nisl euismod.</p>
      </main>
    </div>
  );
}
