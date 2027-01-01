import styles from "@/styles/footer.module.css"
import Link from 'next/link'
import Logo from '@/components/Logo'

export default function Footer()
{
    return(
    <footer className={styles.footer}>
        <div className={styles.about}>
            <Logo />
            <p>A demo shop. Brands and product names belong to their owners, and no pair is shipped.</p>
        </div>
        <nav className={styles.links} aria-label="Footer">
            <Link href="/items">All pairs</Link>
            <Link href="/about">About</Link>
            <Link href="/mentions-legales">Legal notice</Link>
            <Link href="/cgv">Terms of sale</Link>
            <Link href="/confidentialite">Privacy</Link>
            <Link href="/cookies">Cookies</Link>
        </nav>
    </footer>
    )
}
