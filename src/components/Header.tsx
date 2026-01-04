import Link from 'next/link';

export default function Header() {
  return (
    <header className="py-6 border-b border-paper dark:border-chocolate-lighter">
      <div className="container-narrow flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-coral">
          Corgi Games
        </Link>
        <nav className="flex gap-6 text-sm">
          <Link href="/privacy" className="text-espresso-light dark:text-warm-brown hover:text-coral">
            Privacy
          </Link>
          <Link href="/terms" className="text-espresso-light dark:text-warm-brown hover:text-coral">
            Terms
          </Link>
          <Link href="/support" className="text-espresso-light dark:text-warm-brown hover:text-coral">
            Support
          </Link>
        </nav>
      </div>
    </header>
  );
}
