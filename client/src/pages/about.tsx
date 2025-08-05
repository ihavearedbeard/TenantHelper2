import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">About Tenant Helper</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          Supporting renters with clear information, local resources, and the tools to take action.
        </p>
      </div>

      {/* Main Content */}
      <div className="space-y-12">
        {/* Why We Exist */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Why We Exist</h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-slate-700 text-lg leading-relaxed mb-4">
              Tenant Helper was created to support renters facing eviction, harassment, or unsafe housing — especially those who feel overwhelmed or alone. We know how hard it is to navigate confusing legal systems, especially when landlords use fear or illegal tactics to push people out.
            </p>
            <p className="text-slate-700 text-lg leading-relaxed">
              Many tenants don't know their rights. Even when they do, it's not always clear where to turn for help. We're here to change that.
            </p>
          </div>
        </section>

        {/* Our Mission */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Our Mission</h2>
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-6">
              <p className="text-slate-700 text-lg leading-relaxed">
                Our mission is to connect renters with clear, local information about their rights — and make it easier to take action. Whether that means filing a complaint, contacting a legal aid organization, or just figuring out if what's happening is legal, we want you to feel empowered, not helpless.
              </p>
            </CardContent>
          </Card>
        </section>

        {/* Built from Experience */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Built from Experience</h2>
          <div className="prose prose-slate max-w-none">
            <p className="text-slate-700 text-lg leading-relaxed mb-4">
              I created Tenant Helper after being forced out of my rent-controlled duplex in Los Angeles. My landlord used intimidation and illegal tactics to get me out — and even though I work in legal information, I struggled to figure out my rights, file the right forms, and get help in time.
            </p>
            <p className="text-slate-700 text-lg leading-relaxed mb-4">
              That experience stuck with me. If I had that much trouble, I knew countless others were facing the same — or worse — with even fewer resources.
            </p>
            <p className="text-slate-700 text-lg leading-relaxed font-medium">
              This app is for every renter who's ever felt powerless, alone, or unsure of what to do next. You're not alone. Tenant Helper is here to guide you.
            </p>
          </div>
        </section>

        {/* Who We Work With */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Who We Work With</h2>
          <div className="prose prose-slate max-w-none mb-6">
            <p className="text-slate-700 text-lg leading-relaxed mb-6">
              We're not doing this alone. Tenant Helper works with:
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            {[
              "Tenant rights organizations",
              "Legal aid nonprofits", 
              "Pro bono attorneys",
              "City agencies",
              "Community advocates"
            ].map((partner, index) => (
              <div key={index} className="flex items-center space-x-3 p-3 bg-slate-50 rounded-lg">
                <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0"></div>
                <span className="text-slate-700">{partner}</span>
              </div>
            ))}
          </div>
          
          <p className="text-slate-700 text-lg leading-relaxed font-medium">
            Together, we're building a support system that's easy to find — and easier to use.
          </p>
        </section>

        {/* Get Involved */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Get Involved</h2>
          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-8 text-center">
              <p className="text-slate-700 text-lg leading-relaxed mb-6">
                Do you work with tenants? Part of an advocacy group or legal team? Want to help us expand this tool?
              </p>
              <Button className="bg-primary hover:bg-blue-700 text-white">
                <Mail className="mr-2 h-4 w-4" />
                Contact Us
              </Button>
              <p className="text-slate-600 mt-4 font-medium">
                We're building a community, not just an app.
              </p>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  );
}