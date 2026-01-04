import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - Corgi Games",
  description: "Privacy Policy for Corgi Games apps including Corgi Sudoku",
};

export default function PrivacyPolicy() {
  return (
    <div className="container-narrow">
      <div className="card">
        <h1 className="heading-1">Privacy Policy</h1>

        <p className="body-text">
          <strong>Last updated:</strong> January 4, 2025
        </p>

        <h2 className="heading-2">Introduction</h2>
        <p className="body-text">
          Corgi Games (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) respects your privacy. This Privacy Policy explains how we collect, use, and protect information when you use our mobile applications, including Corgi Sudoku.
        </p>

        <h2 className="heading-2">Information We Collect</h2>
        <p className="body-text">
          We collect minimal information to improve our apps:
        </p>
        <ul className="body-text list-disc list-inside mt-2 space-y-1">
          <li>
            <strong>Analytics data:</strong> We receive anonymized analytics through the Apple App Store, including app usage statistics and crash reports. This helps us understand how our apps are used and fix issues.
          </li>
          <li>
            <strong>Game progress:</strong> Your game progress and settings are stored locally on your device. This data never leaves your device.
          </li>
        </ul>

        <h2 className="heading-2">Information We Do Not Collect</h2>
        <p className="body-text">
          We do not collect, store, or have access to:
        </p>
        <ul className="body-text list-disc list-inside mt-2 space-y-1">
          <li>Personal information (name, email, address)</li>
          <li>Location data</li>
          <li>Contacts or address book</li>
          <li>Photos or media files</li>
          <li>Financial or payment information</li>
        </ul>
        <p className="body-text mt-2">
          Our apps do not require account creation. We do not use cloud storage or sync your data to external servers.
        </p>

        <h2 className="heading-2">Third-Party Services</h2>
        <p className="body-text">
          Our apps are distributed through the Apple App Store and built using Expo. These services have their own privacy policies:
        </p>
        <ul className="body-text list-disc list-inside mt-2 space-y-1">
          <li>
            <a
              href="https://www.apple.com/legal/privacy/"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              Apple Privacy Policy
            </a>
          </li>
          <li>
            <a
              href="https://expo.dev/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              Expo Privacy Policy
            </a>
          </li>
        </ul>

        <h2 className="heading-2">Data Retention</h2>
        <p className="body-text">
          Analytics data is retained according to Apple&apos;s policies. Local game data remains on your device until you delete the app.
        </p>

        <h2 className="heading-2">Children&apos;s Privacy</h2>
        <p className="body-text">
          Our apps do not collect personal information from any users, including children. We do not knowingly collect data from children under 13 years of age.
        </p>

        <h2 className="heading-2">Changes to This Policy</h2>
        <p className="body-text">
          We may update this Privacy Policy from time to time. When we do, we will update the &quot;Last updated&quot; date at the top of this page.
        </p>

        <h2 className="heading-2">Contact Us</h2>
        <p className="body-text">
          If you have any questions about this Privacy Policy, please contact us at{" "}
          <a href="mailto:corgigamesapp@gmail.com" className="link">
            corgigamesapp@gmail.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
