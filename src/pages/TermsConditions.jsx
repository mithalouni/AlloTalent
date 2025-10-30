import { Link } from 'react-router-dom';

export default function TermsConditions() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <Link to="/" className="text-blue-600 hover:text-blue-800 mb-6 inline-block">
          ← Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-gray-900 mb-6">Terms & Conditions</h1>

        <p className="text-gray-600 mb-6">
          <strong>Last Updated:</strong> October 28, 2024
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">1. Acceptance of Terms</h2>
          <p className="text-gray-700 mb-4">
            By accessing and using AlloTalent's services, you accept and agree to be bound by the terms and
            provisions of this agreement. If you do not agree to these terms, please do not use our services.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">2. Use of Service</h2>
          <p className="text-gray-700 mb-4">
            AlloTalent provides an AI-powered recruitment interviewing platform. You agree to use the service only
            for lawful purposes and in accordance with these Terms & Conditions.
          </p>
          <p className="text-gray-700 mb-4">You agree not to:</p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
            <li>Use the service in any way that violates applicable laws or regulations</li>
            <li>Attempt to gain unauthorized access to any portion of the service</li>
            <li>Interfere with or disrupt the service or servers</li>
            <li>Use the service to transmit harmful or malicious code</li>
            <li>Collect or harvest any personally identifiable information without consent</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">3. User Accounts</h2>
          <p className="text-gray-700 mb-4">
            When you create an account with us, you must provide accurate, complete, and current information.
            Failure to do so constitutes a breach of the Terms, which may result in immediate termination of
            your account.
          </p>
          <p className="text-gray-700">
            You are responsible for safeguarding the password and for all activities that occur under your account.
            You must immediately notify us of any unauthorized use of your account.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">4. Intellectual Property</h2>
          <p className="text-gray-700 mb-4">
            The service and its original content, features, and functionality are owned by AlloTalent and are
            protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.
          </p>
          <p className="text-gray-700">
            You may not reproduce, distribute, modify, create derivative works of, publicly display, or exploit
            any of our proprietary content without our express written permission.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">5. AI Interview Data</h2>
          <p className="text-gray-700 mb-4">
            By using our AI-powered interview service:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
            <li>You grant us permission to process interview data for service delivery</li>
            <li>We will handle all candidate data in accordance with applicable data protection laws</li>
            <li>Interview recordings and transcripts are stored securely and used only for intended purposes</li>
            <li>You are responsible for obtaining necessary consents from interview candidates</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">6. Payment and Billing</h2>
          <p className="text-gray-700 mb-4">
            Certain features of the service may require payment. You agree to provide accurate billing information
            and authorize us to charge your payment method for all fees incurred.
          </p>
          <p className="text-gray-700">
            All fees are non-refundable unless otherwise stated. We reserve the right to modify our pricing with
            reasonable notice.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">7. Limitation of Liability</h2>
          <p className="text-gray-700 mb-4">
            To the maximum extent permitted by law, AlloTalent shall not be liable for any indirect, incidental,
            special, consequential, or punitive damages resulting from your use or inability to use the service.
          </p>
          <p className="text-gray-700">
            Our AI system provides recommendations and insights, but final hiring decisions remain your responsibility.
            We do not guarantee specific outcomes from using our service.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">8. Termination</h2>
          <p className="text-gray-700">
            We may terminate or suspend your account and access to the service immediately, without prior notice,
            for any breach of these Terms & Conditions or for any other reason we deem appropriate.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">9. Changes to Terms</h2>
          <p className="text-gray-700">
            We reserve the right to modify these terms at any time. We will notify users of any material changes.
            Your continued use of the service after changes constitutes acceptance of the new terms.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">10. Governing Law</h2>
          <p className="text-gray-700">
            These Terms shall be governed by and construed in accordance with applicable laws, without regard to
            conflict of law provisions.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Contact Information</h2>
          <p className="text-gray-700">
            If you have any questions about these Terms & Conditions, please contact us through our{' '}
            <Link to="/contact" className="text-blue-600 hover:text-blue-800">
              contact page
            </Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
