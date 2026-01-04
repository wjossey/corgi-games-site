import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 mt-auto border-t border-paper dark:border-chocolate-lighter">
      <div className="container-narrow">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-text-muted dark:text-warm-brown">
          <p>&copy; {currentYear} Corgi Games. All rights reserved.</p>
          <nav className="flex gap-6">
            <Link href="/privacy" className="hover:text-coral">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-coral">
              Terms
            </Link>
            <Link href="/support" className="hover:text-coral">
              Support
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
