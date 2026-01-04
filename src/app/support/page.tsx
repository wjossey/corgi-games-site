import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Support - Corgi Games",
  description: "Get help with Corgi Games apps including Corgi Sudoku",
};

export default function Support() {
  return (
    <div className="container-narrow">
      <div className="card text-center">
        <h1 className="heading-1">Support</h1>
        <p className="body-text">
          Need help with Corgi Sudoku or have feedback? We&apos;d love to hear from you!
        </p>

        {/* Contact Section */}
        <div className="mt-8 p-6 bg-paper rounded-lg">
          <h2 className="heading-2 !mt-0">Contact Us</h2>
          <p className="body-text mb-4">
            The best way to reach us is by email:
          </p>
          <a
            href="mailto:corgigamesapp@gmail.com"
            className="inline-block px-6 py-3 bg-coral text-white rounded-lg font-medium hover:bg-coral-dark transition-colors"
          >
            corgigamesapp@gmail.com
          </a>
        </div>

        {/* FAQ Section */}
        <div className="mt-8 text-left">
          <h2 className="heading-2 text-center">Frequently Asked Questions</h2>

          <div className="space-y-4 mt-4">
            <div className="p-4 bg-paper rounded-lg">
              <h3 className="font-semibold text-text-primary mb-2">
                How do I save my progress?
              </h3>
              <p className="body-text">
                Your game progress is automatically saved to your device.
              </p>
            </div>

            <div className="p-4 bg-paper rounded-lg">
              <h3 className="font-semibold text-text-primary mb-2">
                Is my data backed up to the cloud?
              </h3>
              <p className="body-text">
                Currently, game data is stored locally on your device only.
              </p>
            </div>

            <div className="p-4 bg-paper rounded-lg">
              <h3 className="font-semibold text-text-primary mb-2">
                How do I report a bug?
              </h3>
              <p className="body-text">
                Email us at{" "}
                <a href="mailto:corgigamesapp@gmail.com" className="link">
                  corgigamesapp@gmail.com
                </a>{" "}
                with a description of the issue and your device info.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
