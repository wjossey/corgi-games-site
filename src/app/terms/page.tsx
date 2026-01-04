import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service - Corgi Games",
  description: "Terms of Service for Corgi Games apps including Corgi Sudoku",
};

export default function TermsOfService() {
  return (
    <div className="container-narrow">
      <div className="card">
        <h1 className="heading-1">Terms of Service</h1>

        <p className="body-text">
          <strong>Last updated:</strong> January 4, 2025
        </p>

        <h2 className="heading-2">Agreement to Terms</h2>
        <p className="body-text">
          By downloading, installing, or using any Corgi Games applications, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our apps.
        </p>

        <h2 className="heading-2">Use of Our Apps</h2>
        <p className="body-text">
          We grant you a limited, non-exclusive, non-transferable license to use our apps for personal, non-commercial purposes. You agree not to:
        </p>
        <ul className="body-text list-disc list-inside mt-2 space-y-1">
          <li>Copy, modify, or distribute the apps or their content</li>
          <li>Reverse engineer, decompile, or disassemble the apps</li>
          <li>Use the apps for any unlawful purpose</li>
          <li>Remove or alter any proprietary notices or labels</li>
        </ul>

        <h2 className="heading-2">Intellectual Property</h2>
        <p className="body-text">
          All content, features, and functionality of our apps, including but not limited to text, graphics, logos, icons, images, audio, and software, are the exclusive property of Corgi Games and are protected by copyright, trademark, and other intellectual property laws.
        </p>

        <h2 className="heading-2">Disclaimer of Warranties</h2>
        <p className="body-text">
          Our apps are provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind, either express or implied. We do not warrant that the apps will be uninterrupted, error-free, or free of viruses or other harmful components.
        </p>

        <h2 className="heading-2">Limitation of Liability</h2>
        <p className="body-text">
          To the fullest extent permitted by law, Corgi Games shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of our apps.
        </p>

        <h2 className="heading-2">Termination</h2>
        <p className="body-text">
          We reserve the right to terminate or suspend your access to our apps at any time, without prior notice or liability, for any reason, including if you breach these Terms of Service.
        </p>

        <h2 className="heading-2">Changes to Terms</h2>
        <p className="body-text">
          We may modify these Terms of Service at any time. Your continued use of our apps after any changes indicates your acceptance of the new terms.
        </p>

        <h2 className="heading-2">Governing Law</h2>
        <p className="body-text">
          These Terms of Service shall be governed by and construed in accordance with the laws of the State of California, United States, without regard to its conflict of law provisions.
        </p>

        <h2 className="heading-2">Contact Us</h2>
        <p className="body-text">
          If you have any questions about these Terms of Service, please contact us at{" "}
          <a href="mailto:corgigamesapp@gmail.com" className="link">
            corgigamesapp@gmail.com
          </a>
          .
        </p>
      </div>
    </div>
  );
}
