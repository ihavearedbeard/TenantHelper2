export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-6">About Tenant Helper</h1>
        
        <div className="max-w-none">
          <p className="text-lg text-slate-600 mb-6">
            Tenant Helper was created to support renters who are facing eviction, harassment, or unsafe housing, 
            especially those who feel overwhelmed or alone in the process. We know how hard it is to navigate 
            confusing legal systems, especially when landlords use fear, pressure, or illegal tactics to push 
            people out of their homes.
          </p>
          <p className="text-lg text-slate-600 mb-6">
            Many tenants don't know their rights. And even when they do, it's not always clear where to turn 
            for help. We're here to change that.
          </p>
          
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Built from Experience</h2>
          <p className="text-lg text-slate-600 mb-4">
            Inspiration for Tenant Helper came from my real-life experience of being forced out of a 
            rent-controlled duplex in Los Angeles. My landlord used intimidation and illegal tactics, 
            and ultimately, a legal loophole, to force me and my family out of our home of 8 years. 
            The experience was stressful, confusing, and time consuming.
          </p>
          <p className="text-lg text-slate-600 mb-4">
            That experience stuck with me. If I had that much trouble, I knew countless others were 
            facing the same, or worse, with even fewer resources.
          </p>
          <p className="text-lg text-slate-600 mb-6">
            This app is for every renter who's ever felt powerless, alone, or unsure of what to do next. 
            You're not alone. Tenant Helper is here to guide you.
          </p>
          
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Our Mission</h2>
          <p className="text-lg text-slate-600 mb-6">
            Our mission is to connect renters with clear, local information about their rights and make it 
            easier to take action. Whether that means filing a complaint, contacting a legal aid organization, 
            or just understanding if what's happening to you is legal, we want you to feel empowered, not helpless.
          </p>
          
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Who We Work With</h2>
          <p className="text-lg text-slate-600 mb-4">
            We're not doing this alone. Tenant Helper works in partnership with:
          </p>
          <ul className="list-disc pl-6 text-lg text-slate-600 space-y-2 mb-6">
            <li>Tenant rights organizations</li>
            <li>Legal aid nonprofits</li>
            <li>Pro bono attorneys</li>
            <li>City agencies</li>
            <li>Community advocates</li>
          </ul>
          <p className="text-lg text-slate-600 mb-6">
            Together, we're building a support system that's easy to find — and easier to use.
          </p>
          
          <h2 className="text-2xl font-semibold text-slate-900 mb-4">Legal Disclaimer</h2>
          <p className="text-lg text-slate-600 mb-4">
            Tenant Helper provides educational information and resources but does not provide legal advice. 
            The information on this site is not a substitute for professional legal counsel. For specific 
            legal questions or issues, please consult with a qualified attorney or legal aid organization.
          </p>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mt-8">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">For Organizations</h3>
            <p className="text-lg text-blue-800">
              Are you a tenant organization, legal aid group, or housing advocacy organization? 
              We'd love to collaborate and include your resources in our platform. Contact us to learn more.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}