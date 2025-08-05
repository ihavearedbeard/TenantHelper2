export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-6">About Tenant Helper</h1>
        
        <div className="prose prose-slate max-w-none">
          <p className="text-lg text-slate-600 mb-6">
            Tenant Helper is a comprehensive web application designed to empower renters with knowledge, 
            tools, and resources to understand their rights and navigate housing challenges.
          </p>
          
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Built from Experience</h2>
          <p className="text-slate-600 mb-4">
            Inspiration for Tenant Helper came from my real-life experience of being forced out of a 
            rent-controlled duplex in Los Angeles. My landlord used intimidation and illegal tactics, 
            and ultimately, a legal loophole, to force me and my family out of our home of 8 years. 
            The experience was stressful, confusing, and time consuming.
          </p>
          <p className="text-slate-600 mb-4">
            That experience stuck with me. If I had that much trouble, I knew countless others were 
            facing the same, or worse, with even fewer resources.
          </p>
          <p className="text-slate-600 mb-6">
            This app is for every renter who's ever felt powerless, alone, or unsure of what to do next. 
            You're not alone. Tenant Helper is here to guide you.
          </p>
          
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Our Mission</h2>
          <p className="text-slate-600 mb-6">
            We believe every tenant deserves to know their rights and have access to support when facing 
            housing issues. Our platform provides free, accessible resources to help tenants identify 
            potentially illegal landlord practices and connect with assistance when needed.
          </p>
          
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">What We Offer</h2>
          <ul className="list-disc pl-6 text-slate-600 space-y-2 mb-6">
            <li>Educational resources about tenant rights and responsibilities</li>
            <li>Interactive tools to assess potentially illegal landlord practices</li>
            <li>Directory of legal aid organizations and tenant support groups</li>
            <li>Location-specific information for major cities</li>
          </ul>
          
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Legal Disclaimer</h2>
          <p className="text-slate-600 mb-4">
            Tenant Helper provides educational information and resources but does not provide legal advice. 
            The information on this site is not a substitute for professional legal counsel. For specific 
            legal questions or issues, please consult with a qualified attorney or legal aid organization.
          </p>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-8">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">For Organizations</h3>
            <p className="text-blue-800">
              Are you a tenant organization, legal aid group, or housing advocacy organization? 
              We'd love to collaborate and include your resources in our platform. Contact us to learn more.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}