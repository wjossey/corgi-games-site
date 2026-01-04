# Corgi Games Website Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a static website for corgigames.com with Privacy Policy, Terms of Service, and Support pages for iOS App Store submission.

**Architecture:** Next.js 14 App Router with static export. Tailwind CSS for styling with custom theme matching Corgi Sudoku app. Three content pages plus a simple home page with navigation.

**Tech Stack:** Next.js 14, TypeScript, Tailwind CSS, Cloudflare Pages

---

### Task 1: Initialize Next.js Project

**Files:**
- Create: `package.json`
- Create: `next.config.js`
- Create: `tsconfig.json`
- Create: `tailwind.config.js`
- Create: `postcss.config.js`

**Step 1: Create Next.js app with TypeScript and Tailwind**

Run:
```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --no-import-alias
```

When prompted, accept defaults. Use `--yes` flag or answer:
- Would you like to use TypeScript? Yes
- Would you like to use ESLint? Yes
- Would you like to use Tailwind CSS? Yes
- Would you like your code inside a `src/` directory? Yes
- Would you like to use App Router? Yes
- Would you like to use Turbopack? No
- Would you like to customize the import alias? No

**Step 2: Verify project created**

Run: `ls -la src/app`
Expected: `layout.tsx`, `page.tsx`, `globals.css` exist

**Step 3: Commit initial setup**

```bash
git add .
git commit -m "chore: initialize Next.js project with TypeScript and Tailwind"
```

---

### Task 2: Configure Static Export and Theme

**Files:**
- Modify: `next.config.js`
- Modify: `tailwind.config.ts`
- Modify: `src/app/globals.css`

**Step 1: Configure static export**

Replace `next.config.ts` with:

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
```

**Step 2: Configure Tailwind theme with Corgi Sudoku colors**

Replace `tailwind.config.ts` with:

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Light mode
        cream: '#FBF7F4',
        paper: '#F5EFE9',
        coral: {
          DEFAULT: '#E07A5F',
          light: '#F4A896',
          dark: '#C4563D',
        },
        tan: '#D4A574',
        espresso: {
          DEFAULT: '#2C2416',
          light: '#5C4D3C',
          muted: '#8B7D6B',
        },
        // Dark mode
        chocolate: {
          DEFAULT: '#1A1410',
          light: '#2C241C',
          lighter: '#362C22',
        },
        warmWhite: '#F5EFE9',
        warmBrown: '#C4B8A8',
      },
    },
  },
  plugins: [],
};

export default config;
```

**Step 3: Set up global CSS with theme variables**

Replace `src/app/globals.css` with:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-cream text-espresso antialiased;
  }

  .dark body {
    @apply bg-chocolate text-warmWhite;
  }
}

@layer components {
  .container-narrow {
    @apply max-w-2xl mx-auto px-6;
  }

  .card {
    @apply bg-white dark:bg-chocolate-light rounded-lg p-6 shadow-sm;
  }

  .heading-1 {
    @apply text-3xl font-bold text-espresso dark:text-warmWhite mb-4;
  }

  .heading-2 {
    @apply text-xl font-semibold text-espresso dark:text-warmWhite mb-3 mt-6;
  }

  .body-text {
    @apply text-espresso-light dark:text-warmBrown leading-relaxed;
  }

  .link {
    @apply text-coral hover:text-coral-dark underline underline-offset-2;
  }
}
```

**Step 4: Verify Tailwind config is valid**

Run: `npx tailwindcss --help`
Expected: No errors

**Step 5: Commit theme configuration**

```bash
git add .
git commit -m "feat: configure static export and Corgi Sudoku theme"
```

---

### Task 3: Create Layout Components

**Files:**
- Create: `src/components/Header.tsx`
- Create: `src/components/Footer.tsx`
- Modify: `src/app/layout.tsx`

**Step 1: Create Header component**

Create `src/components/Header.tsx`:

```tsx
import Link from 'next/link';

export default function Header() {
  return (
    <header className="py-6 border-b border-paper dark:border-chocolate-lighter">
      <div className="container-narrow flex items-center justify-between">
        <Link href="/" className="text-xl font-bold text-coral">
          Corgi Games
        </Link>
        <nav className="flex gap-6 text-sm">
          <Link href="/privacy" className="text-espresso-light dark:text-warmBrown hover:text-coral">
            Privacy
          </Link>
          <Link href="/terms" className="text-espresso-light dark:text-warmBrown hover:text-coral">
            Terms
          </Link>
          <Link href="/support" className="text-espresso-light dark:text-warmBrown hover:text-coral">
            Support
          </Link>
        </nav>
      </div>
    </header>
  );
}
```

**Step 2: Create Footer component**

Create `src/components/Footer.tsx`:

```tsx
import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 mt-auto border-t border-paper dark:border-chocolate-lighter">
      <div className="container-narrow">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-espresso-muted dark:text-warmBrown">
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
```

**Step 3: Update root layout**

Replace `src/app/layout.tsx` with:

```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Corgi Games",
  description: "Home of Corgi Sudoku and more delightful games",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans min-h-screen flex flex-col bg-cream dark:bg-chocolate`}
      >
        <Header />
        <main className="flex-1 py-12">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
```

**Step 4: Verify build works**

Run: `npm run build`
Expected: Build succeeds, `out/` directory created

**Step 5: Commit layout components**

```bash
git add .
git commit -m "feat: add Header and Footer layout components"
```

---

### Task 4: Create Home Page

**Files:**
- Modify: `src/app/page.tsx`

**Step 1: Create simple home page**

Replace `src/app/page.tsx` with:

```tsx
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
```

**Step 2: Verify home page renders**

Run: `npm run dev`
Open: http://localhost:3000
Expected: Home page with Corgi Games header, navigation, and buttons

Stop dev server with Ctrl+C.

**Step 3: Commit home page**

```bash
git add .
git commit -m "feat: add home page with navigation"
```

---

### Task 5: Create Privacy Policy Page

**Files:**
- Create: `src/app/privacy/page.tsx`

**Step 1: Create Privacy Policy page**

Create `src/app/privacy/page.tsx`:

```tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - Corgi Games',
  description: 'Privacy Policy for Corgi Games apps including Corgi Sudoku',
};

export default function PrivacyPolicy() {
  return (
    <div className="container-narrow">
      <article className="card">
        <h1 className="heading-1">Privacy Policy</h1>
        <p className="text-sm text-espresso-muted dark:text-warmBrown mb-6">
          Last updated: January 4, 2025
        </p>

        <div className="space-y-6 body-text">
          <section>
            <h2 className="heading-2">Introduction</h2>
            <p>
              Corgi Games (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) respects your privacy. This Privacy Policy
              explains how we collect, use, and protect information when you use our mobile
              applications, including Corgi Sudoku.
            </p>
          </section>

          <section>
            <h2 className="heading-2">Information We Collect</h2>
            <p>
              Our apps collect minimal data to provide you with a great experience:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>
                <strong>Analytics Data:</strong> We use standard app store analytics (Apple App
                Store) to understand app performance, including crash reports, basic usage
                statistics, and device information.
              </li>
              <li>
                <strong>Game Progress:</strong> Your game progress and settings are stored
                locally on your device only.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="heading-2">Information We Do Not Collect</h2>
            <p>We do not collect:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Personal identification information (name, email, phone number)</li>
              <li>Location data</li>
              <li>Contacts or address book information</li>
              <li>Photos, videos, or other media</li>
              <li>Financial or payment information</li>
            </ul>
            <p className="mt-2">
              Our apps do not require user accounts and do not store any data in the cloud.
            </p>
          </section>

          <section>
            <h2 className="heading-2">Third-Party Services</h2>
            <p>
              Our apps may use the following third-party services:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>
                <strong>Apple App Store:</strong> Standard analytics and crash reporting
                provided by Apple. See{' '}
                <a
                  href="https://www.apple.com/legal/privacy/"
                  className="link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apple&apos;s Privacy Policy
                </a>.
              </li>
              <li>
                <strong>Expo:</strong> We use Expo for app development, which may collect
                anonymous usage data. See{' '}
                <a
                  href="https://expo.dev/privacy"
                  className="link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Expo&apos;s Privacy Policy
                </a>.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="heading-2">Data Retention</h2>
            <p>
              Analytics data is retained according to Apple&apos;s standard retention policies.
              Local game data remains on your device until you delete the app.
            </p>
          </section>

          <section>
            <h2 className="heading-2">Children&apos;s Privacy</h2>
            <p>
              Our apps do not knowingly collect personal information from children under 13.
              Since we do not collect personal information from any users, our apps are safe
              for users of all ages.
            </p>
          </section>

          <section>
            <h2 className="heading-2">Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any
              changes by posting the new Privacy Policy on this page and updating the
              &quot;Last updated&quot; date.
            </p>
          </section>

          <section>
            <h2 className="heading-2">Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, please contact us at:{' '}
              <a href="mailto:corgigames@gmail.com" className="link">
                corgigames@gmail.com
              </a>
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
```

**Step 2: Verify page renders**

Run: `npm run dev`
Open: http://localhost:3000/privacy
Expected: Privacy Policy page with all sections

Stop dev server with Ctrl+C.

**Step 3: Commit Privacy Policy page**

```bash
git add .
git commit -m "feat: add Privacy Policy page"
```

---

### Task 6: Create Terms of Service Page

**Files:**
- Create: `src/app/terms/page.tsx`

**Step 1: Create Terms of Service page**

Create `src/app/terms/page.tsx`:

```tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service - Corgi Games',
  description: 'Terms of Service for Corgi Games apps including Corgi Sudoku',
};

export default function TermsOfService() {
  return (
    <div className="container-narrow">
      <article className="card">
        <h1 className="heading-1">Terms of Service</h1>
        <p className="text-sm text-espresso-muted dark:text-warmBrown mb-6">
          Last updated: January 4, 2025
        </p>

        <div className="space-y-6 body-text">
          <section>
            <h2 className="heading-2">Agreement to Terms</h2>
            <p>
              By downloading, installing, or using any Corgi Games application (&quot;Apps&quot;),
              including Corgi Sudoku, you agree to be bound by these Terms of Service
              (&quot;Terms&quot;). If you do not agree to these Terms, do not use our Apps.
            </p>
          </section>

          <section>
            <h2 className="heading-2">Use of Our Apps</h2>
            <p>
              Corgi Games grants you a limited, non-exclusive, non-transferable, revocable
              license to use our Apps for your personal, non-commercial use. You agree not to:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Copy, modify, or distribute the Apps</li>
              <li>Reverse engineer or attempt to extract the source code</li>
              <li>Use the Apps for any unlawful purpose</li>
              <li>Remove any copyright or proprietary notices</li>
            </ul>
          </section>

          <section>
            <h2 className="heading-2">Intellectual Property</h2>
            <p>
              All content, features, and functionality of our Apps, including but not limited
              to text, graphics, logos, icons, images, and software, are the exclusive
              property of Corgi Games and are protected by copyright, trademark, and other
              intellectual property laws.
            </p>
          </section>

          <section>
            <h2 className="heading-2">Disclaimer of Warranties</h2>
            <p>
              Our Apps are provided &quot;as is&quot; and &quot;as available&quot; without warranties of any
              kind, either express or implied. We do not warrant that the Apps will be
              uninterrupted, error-free, or free of viruses or other harmful components.
            </p>
          </section>

          <section>
            <h2 className="heading-2">Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, Corgi Games shall not be liable for
              any indirect, incidental, special, consequential, or punitive damages, or any
              loss of profits or revenues, whether incurred directly or indirectly, or any
              loss of data, use, goodwill, or other intangible losses resulting from your
              use of our Apps.
            </p>
          </section>

          <section>
            <h2 className="heading-2">Termination</h2>
            <p>
              We reserve the right to terminate or suspend your access to our Apps at any
              time, without prior notice or liability, for any reason, including if you
              breach these Terms.
            </p>
          </section>

          <section>
            <h2 className="heading-2">Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. We will notify users
              of any material changes by updating the &quot;Last updated&quot; date. Your continued
              use of the Apps after such changes constitutes acceptance of the new Terms.
            </p>
          </section>

          <section>
            <h2 className="heading-2">Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of
              the State of California, United States, without regard to its conflict of law
              provisions.
            </p>
          </section>

          <section>
            <h2 className="heading-2">Contact Us</h2>
            <p>
              If you have any questions about these Terms, please contact us at:{' '}
              <a href="mailto:corgigames@gmail.com" className="link">
                corgigames@gmail.com
              </a>
            </p>
          </section>
        </div>
      </article>
    </div>
  );
}
```

**Step 2: Verify page renders**

Run: `npm run dev`
Open: http://localhost:3000/terms
Expected: Terms of Service page with all sections

Stop dev server with Ctrl+C.

**Step 3: Commit Terms of Service page**

```bash
git add .
git commit -m "feat: add Terms of Service page"
```

---

### Task 7: Create Support Page

**Files:**
- Create: `src/app/support/page.tsx`

**Step 1: Create Support page**

Create `src/app/support/page.tsx`:

```tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Support - Corgi Games',
  description: 'Get help with Corgi Games apps including Corgi Sudoku',
};

export default function Support() {
  return (
    <div className="container-narrow">
      <div className="card text-center">
        <h1 className="heading-1">Support</h1>
        <p className="body-text mb-8">
          Need help with Corgi Sudoku or have feedback? We&apos;d love to hear from you!
        </p>

        <div className="bg-paper dark:bg-chocolate-lighter rounded-lg p-6 mb-8">
          <h2 className="text-lg font-semibold text-espresso dark:text-warmWhite mb-2">
            Contact Us
          </h2>
          <p className="body-text mb-4">
            The best way to reach us is by email:
          </p>
          <a
            href="mailto:corgigames@gmail.com"
            className="inline-block px-6 py-3 bg-coral text-white rounded-lg font-medium hover:bg-coral-dark transition-colors"
          >
            corgigames@gmail.com
          </a>
        </div>

        <div className="text-left space-y-6">
          <section>
            <h2 className="heading-2">Frequently Asked Questions</h2>

            <div className="space-y-4 mt-4">
              <div className="bg-paper dark:bg-chocolate-lighter rounded-lg p-4">
                <h3 className="font-semibold text-espresso dark:text-warmWhite mb-2">
                  How do I save my progress?
                </h3>
                <p className="body-text text-sm">
                  Your game progress is automatically saved to your device. As long as you
                  don&apos;t delete the app, your progress will be preserved.
                </p>
              </div>

              <div className="bg-paper dark:bg-chocolate-lighter rounded-lg p-4">
                <h3 className="font-semibold text-espresso dark:text-warmWhite mb-2">
                  Is my data backed up to the cloud?
                </h3>
                <p className="body-text text-sm">
                  Currently, game data is stored locally on your device only. We recommend
                  using your device&apos;s backup features to preserve your data.
                </p>
              </div>

              <div className="bg-paper dark:bg-chocolate-lighter rounded-lg p-4">
                <h3 className="font-semibold text-espresso dark:text-warmWhite mb-2">
                  How do I report a bug?
                </h3>
                <p className="body-text text-sm">
                  Please email us at{' '}
                  <a href="mailto:corgigames@gmail.com" className="link">
                    corgigames@gmail.com
                  </a>{' '}
                  with a description of the issue and the device you&apos;re using.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
```

**Step 2: Verify page renders**

Run: `npm run dev`
Open: http://localhost:3000/support
Expected: Support page with contact info and FAQ

Stop dev server with Ctrl+C.

**Step 3: Commit Support page**

```bash
git add .
git commit -m "feat: add Support page with FAQ"
```

---

### Task 8: Final Build and Verification

**Files:**
- Verify: `out/` directory

**Step 1: Run production build**

Run: `npm run build`
Expected: Build succeeds with no errors

**Step 2: Verify static output**

Run: `ls out/`
Expected: `index.html`, `privacy.html`, `terms.html`, `support.html` (or directories with index.html)

**Step 3: Test static site locally**

Run: `npx serve out`
Open: http://localhost:3000
Expected: All pages work, navigation works, styling looks correct

Test each page:
- http://localhost:3000 - Home
- http://localhost:3000/privacy - Privacy Policy
- http://localhost:3000/terms - Terms of Service
- http://localhost:3000/support - Support

Stop server with Ctrl+C.

**Step 4: Commit final state**

```bash
git add .
git commit -m "chore: verify production build"
```

---

### Task 9: Deploy to Cloudflare Pages

**Note:** This task requires manual Cloudflare dashboard access.

**Step 1: Create Cloudflare Pages project**

1. Go to https://dash.cloudflare.com
2. Select your account
3. Go to Workers & Pages > Create > Pages
4. Choose "Upload assets" or connect to Git repo

**Step 2: If uploading manually**

Run: `cd out && zip -r ../corgigames-site.zip .`
Upload the zip file to Cloudflare Pages.

**Step 3: Configure custom domain**

1. In Cloudflare Pages project settings, go to Custom domains
2. Add `corgigames.com`
3. Add `www.corgigames.com` (optional)
4. DNS should auto-configure since domain is already in Cloudflare

**Step 4: Verify live site**

Open: https://corgigames.com
Expected: All pages load correctly

**Step 5: Get URLs for App Store Connect**

- Privacy Policy: `https://corgigames.com/privacy`
- Support URL: `https://corgigames.com/support`
- Terms of Service: `https://corgigames.com/terms`
