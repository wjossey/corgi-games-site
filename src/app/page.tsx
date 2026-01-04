import Link from 'next/link';

export default function Home() {
  return (
    <div className="container-narrow">
      <div className="card text-center">
        <h1 className="heading-1">Corgi Games</h1>
        <p className="body-text mb-8">
          Home of Corgi Sudoku and more delightful games.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/support"
            className="inline-block px-6 py-3 bg-coral text-white rounded-lg font-medium hover:bg-coral-dark transition-colors"
          >
            Get Support
          </Link>
          <Link
            href="/privacy"
            className="inline-block px-6 py-3 border border-coral text-coral rounded-lg font-medium hover:bg-coral hover:text-white transition-colors"
          >
            Privacy Policy
          </Link>
        </div>
      </div>
    </div>
  );
}
