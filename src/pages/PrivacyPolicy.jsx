import { Link } from 'react-router-dom';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <Link to="/" className="text-blue-600 hover:text-blue-800 mb-6 inline-block">
          ← Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-gray-900 mb-6">Privacy Policy</h1>

        <p className="text-gray-600 mb-6">
          <strong>Last Updated:</strong> October 28, 2024
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">1. Introduction</h2>
          <p className="text-gray-700 mb-4">
            At AlloTalent, we are committed to protecting your privacy and ensuring the security of your personal
            information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information
            when you use our AI-powered recruitment interview platform.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">2. Information We Collect</h2>

          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Personal Information</h3>
            <p className="text-gray-700 mb-2">We may collect the following personal information:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Name, email address, and contact information</li>
              <li>Company name and job title</li>
              <li>Account credentials and authentication information</li>
              <li>Payment and billing information</li>
            </ul>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Interview Data</h3>
            <p className="text-gray-700 mb-2">When conducting interviews, we collect:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Candidate responses and interview recordings</li>
              <li>Resume and application materials</li>
              <li>AI-generated interview insights and assessments</li>
              <li>Interview scheduling and participation data</li>
            </ul>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Usage Information</h3>
            <p className="text-gray-700 mb-2">We automatically collect:</p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Device information and IP addresses</li>
              <li>Browser type and operating system</li>
              <li>Usage patterns and feature interactions</li>
              <li>Log files and analytics data</li>
            </ul>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">3. How We Use Your Information</h2>
          <p className="text-gray-700 mb-4">We use collected information for the following purposes:</p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
            <li>Providing and maintaining our AI interview services</li>
            <li>Processing and analyzing interview data</li>
            <li>Improving our AI models and service quality</li>
            <li>Sending service updates and communications</li>
            <li>Processing payments and preventing fraud</li>
            <li>Complying with legal obligations</li>
            <li>Analyzing usage patterns to improve user experience</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">4. Data Sharing and Disclosure</h2>
          <p className="text-gray-700 mb-4">
            We do not sell your personal information. We may share your information in the following circumstances:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
            <li><strong>Service Providers:</strong> With trusted third-party vendors who assist in service delivery</li>
            <li><strong>Legal Requirements:</strong> When required by law or to protect our rights</li>
            <li><strong>Business Transfers:</strong> In connection with mergers or acquisitions</li>
            <li><strong>With Your Consent:</strong> When you explicitly authorize data sharing</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">5. Data Security</h2>
          <p className="text-gray-700 mb-4">
            We implement industry-standard security measures to protect your information:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
            <li>Encryption of data in transit and at rest</li>
            <li>Regular security audits and assessments</li>
            <li>Access controls and authentication protocols</li>
            <li>Secure cloud infrastructure with redundancy</li>
            <li>Employee training on data protection practices</li>
          </ul>
          <p className="text-gray-700">
            However, no method of transmission over the internet is 100% secure. While we strive to protect your
            personal information, we cannot guarantee absolute security.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">6. Data Retention</h2>
          <p className="text-gray-700">
            We retain your personal information for as long as necessary to fulfill the purposes outlined in this
            Privacy Policy, unless a longer retention period is required by law. Interview data is retained according
            to your account settings and applicable regulations.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">7. Your Rights</h2>
          <p className="text-gray-700 mb-4">Depending on your location, you may have the following rights:</p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
            <li><strong>Access:</strong> Request access to your personal information</li>
            <li><strong>Correction:</strong> Request correction of inaccurate data</li>
            <li><strong>Deletion:</strong> Request deletion of your personal information</li>
            <li><strong>Portability:</strong> Request transfer of your data</li>
            <li><strong>Opt-out:</strong> Unsubscribe from marketing communications</li>
            <li><strong>Restriction:</strong> Request restriction of processing</li>
          </ul>
          <p className="text-gray-700">
            To exercise these rights, please contact us through our{' '}
            <Link to="/contact" className="text-blue-600 hover:text-blue-800">
              contact page
            </Link>.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">8. AI and Machine Learning</h2>
          <p className="text-gray-700 mb-4">
            Our AI system processes interview data to provide insights and recommendations. We are committed to:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
            <li>Ensuring fairness and minimizing bias in AI assessments</li>
            <li>Transparency about how AI makes decisions</li>
            <li>Regular auditing of AI models for accuracy and fairness</li>
            <li>Allowing human oversight of AI-generated recommendations</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">9. Children's Privacy</h2>
          <p className="text-gray-700">
            Our service is not intended for individuals under the age of 18. We do not knowingly collect personal
            information from children. If you believe we have collected information from a child, please contact us
            immediately.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">10. International Data Transfers</h2>
          <p className="text-gray-700">
            Your information may be transferred to and processed in countries other than your country of residence.
            We ensure appropriate safeguards are in place to protect your information in accordance with this Privacy
            Policy and applicable laws.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">11. Changes to This Policy</h2>
          <p className="text-gray-700">
            We may update this Privacy Policy from time to time. We will notify you of any material changes by
            posting the new policy on this page and updating the "Last Updated" date. We encourage you to review
            this policy periodically.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">12. Contact Us</h2>
          <p className="text-gray-700 mb-4">
            If you have any questions about this Privacy Policy or our data practices, please contact us:
          </p>
          <ul className="list-none text-gray-700 space-y-2">
            <li>Through our <Link to="/contact" className="text-blue-600 hover:text-blue-800">contact page</Link></li>
            <li>Email: privacy@allotalent.com</li>
            <li>Address: [Your Company Address]</li>
          </ul>
        </section>

        <div className="bg-blue-50 border-l-4 border-blue-400 p-4 mt-8">
          <p className="text-blue-900">
            <strong>Your Privacy Matters:</strong> We are committed to transparency and protecting your rights.
            If you have concerns about how your data is handled, please don't hesitate to reach out.
          </p>
        </div>
      </div>
    </div>
  );
}
