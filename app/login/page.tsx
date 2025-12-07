'use client';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import styles from './login.module.css';

export default function LoginPage() {
  const router = useRouter();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push('/main');
  }

  return (
    <div className={styles.background}>
      <div className={styles.logoContainer}>
        <Image src="/logo.png" alt="Logo" width={80} height={80} />
      </div>
      <form className={styles.form} onSubmit={handleSubmit}>
        <h2>Login</h2>
        <input type="text" placeholder="Benutzername" className={styles.input} />
        <input type="password" placeholder="Passwort" className={styles.input} />
        <button type="submit" className={styles.button}>Login</button>
      </form>
      <footer className={styles.footer}>
        &copy; 2025 Dein Unternehmen
      </footer>
    </div>
  );
}