import { Link } from 'react-router-dom';

export default function CookiesPolicy() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-8">
        <Link to="/" className="text-blue-600 hover:text-blue-800 mb-6 inline-block">
          ← Back to Home
        </Link>

        <h1 className="text-4xl font-bold text-gray-900 mb-6">Cookie Policy</h1>

        <p className="text-gray-600 mb-6">
          <strong>Last Updated:</strong> October 28, 2024
        </p>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">What Are Cookies?</h2>
          <p className="text-gray-700 mb-4">
            Cookies are small text files that are placed on your computer or mobile device when you visit our website.
            They are widely used to make websites work more efficiently and provide information to the owners of the site.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">How We Use Cookies</h2>
          <p className="text-gray-700 mb-4">
            AlloTalent uses cookies to:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-2 mb-4">
            <li>Remember your preferences and settings</li>
            <li>Understand how you use our website</li>
            <li>Improve your user experience</li>
            <li>Analyze website traffic and performance</li>
            <li>Provide personalized content and recommendations</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Types of Cookies We Use</h2>

          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Essential Cookies</h3>
            <p className="text-gray-700">
              These cookies are necessary for the website to function properly. They enable basic functions like
              page navigation and access to secure areas of the website.
            </p>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Analytics Cookies</h3>
            <p className="text-gray-700">
              We use analytics cookies to understand how visitors interact with our website. This helps us improve
              our services and user experience.
            </p>
          </div>

          <div className="mb-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">Functional Cookies</h3>
            <p className="text-gray-700">
              These cookies allow us to remember choices you make and provide enhanced, personalized features.
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Managing Cookies</h2>
          <p className="text-gray-700 mb-4">
            You can control and manage cookies in various ways. Please note that removing or blocking cookies
            may impact your user experience and some features of our website may no longer work.
          </p>
          <p className="text-gray-700">
            Most browsers allow you to refuse or accept cookies. You can also delete cookies that have already
            been set. The methods for doing this vary from browser to browser. Please refer to your browser's
            help section for instructions.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Third-Party Cookies</h2>
          <p className="text-gray-700">
            Some cookies may be placed by third-party service providers who perform services on our behalf.
            These providers may use cookies to collect information about your online activities across different
            websites.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Contact Us</h2>
          <p className="text-gray-700">
            If you have any questions about our use of cookies, please contact us through our{' '}
            <Link to="/contact" className="text-blue-600 hover:text-blue-800">
              contact page
            </Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
