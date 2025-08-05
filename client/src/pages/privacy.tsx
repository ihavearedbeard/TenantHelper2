export default function Privacy() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-6">Privacy Policy</h1>
        
        <div className="prose prose-slate max-w-none">
          <p className="text-sm text-slate-500 mb-6">
            Last updated: January 2025
          </p>
          
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Information We Collect</h2>
          <p className="text-slate-600 mb-4">
            Tenant Helper is designed with privacy in mind. We collect minimal information to provide our services:
          </p>
          <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-6">
            <li>Location data (city/state) when you select your location for relevant resources</li>
            <li>Basic usage analytics to improve our services</li>
            <li>Any information you voluntarily provide when using our tools or forms</li>
          </ul>
          
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">How We Use Your Information</h2>
          <p className="text-slate-600 mb-6">
            We use the information we collect to:
          </p>
          <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-6">
            <li>Provide location-relevant tenant rights information</li>
            <li>Improve our services and user experience</li>
            <li>Connect you with appropriate local resources</li>
          </ul>
          
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Information Sharing</h2>
          <p className="text-slate-600 mb-6">
            We do not sell, trade, or otherwise transfer your personal information to third parties. 
            We may share aggregated, non-personally identifiable information for research or advocacy purposes.
          </p>
          
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Data Security</h2>
          <p className="text-slate-600 mb-6">
            We implement appropriate security measures to protect your information. However, no method 
            of transmission over the internet or electronic storage is 100% secure.
          </p>
          
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Your Rights</h2>
          <p className="text-slate-600 mb-6">
            You have the right to:
          </p>
          <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-6">
            <li>Access and update your information</li>
            <li>Request deletion of your data</li>
            <li>Opt out of data collection where possible</li>
          </ul>
          
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Contact Us</h2>
          <p className="text-slate-600">
            If you have questions about this Privacy Policy, please contact us through our support channels.
          </p>
        </div>
      </div>
    </div>
  );
}