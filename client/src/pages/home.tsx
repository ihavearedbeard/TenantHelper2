import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Scale, HelpCircle, Phone, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <div className="bg-gradient-to-r from-primary to-secondary text-white p-8 rounded-2xl shadow-lg mb-8">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Tenant Helper</h2>
          <p className="text-xl md:text-2xl text-blue-100 mb-2">Know Your Rights. Get Protected.</p>
          <p className="text-blue-200 max-w-2xl mx-auto">
            Free resources and tools to help tenants understand their rights, identify illegal practices, and find assistance when needed.
          </p>
        </div>
      </div>

      {/* Main Navigation Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {/* Know Your Rights Card */}
        <Card className="hover:shadow-lg transition-shadow border border-slate-200 overflow-hidden">
          <CardContent className="p-6">
            <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-xl mb-4 mx-auto">
              <Scale className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3 text-center">Know Your Rights</h3>
            <p className="text-slate-600 text-center mb-6">
              Learn about tenant rights, lease agreements, security deposits, and more.
            </p>
            <Button asChild className="w-full bg-primary hover:bg-blue-700 text-white">
              <Link href="/rights">
                Explore Rights <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* Is This Legal Card */}
        <Card className="hover:shadow-lg transition-shadow border border-slate-200 overflow-hidden">
          <CardContent className="p-6">
            <div className="flex items-center justify-center w-16 h-16 bg-green-100 rounded-xl mb-4 mx-auto">
              <HelpCircle className="h-8 w-8 text-secondary" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3 text-center">Is This Legal?</h3>
            <p className="text-slate-600 text-center mb-6">
              Quick checker to help determine if your landlord's actions might be illegal.
            </p>
            <Button asChild className="w-full bg-secondary hover:bg-green-700 text-white">
              <Link href="/checker">
                Check Now <i className="fas fa-search ml-2"></i>
              </Link>
            </Button>
          </CardContent>
        </Card>

        {/* Get Help Card */}
        <Card className="hover:shadow-lg transition-shadow border border-slate-200 overflow-hidden">
          <CardContent className="p-6">
            <div className="flex items-center justify-center w-16 h-16 bg-red-100 rounded-xl mb-4 mx-auto">
              <Phone className="h-8 w-8 text-accent" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3 text-center">Get Help Now</h3>
            <p className="text-slate-600 text-center mb-6">
              Find legal aid, tenant organizations, and emergency resources in your area.
            </p>
            <Button asChild className="w-full bg-accent hover:bg-red-700 text-white">
              <Link href="/help">
                Find Help <i className="fas fa-hand-holding-heart ml-2"></i>
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Mission Statement */}
      <Card className="border border-slate-200 p-8 mb-8">
        <h3 className="text-2xl font-semibold text-slate-900 mb-4 text-center">Our Mission</h3>
        <p className="text-lg text-slate-700 leading-relaxed text-center max-w-4xl mx-auto">
          Tenant Helper is a support platform for renters — connecting people to legal information, tenant advocates, and community resources to protect their housing and fight back against displacement.
        </p>
      </Card>

      {/* Call to Action for Organizations */}
      <Card className="border border-primary bg-blue-50 p-8 mb-8">
        <div className="text-center">
          <h3 className="text-2xl font-semibold text-slate-900 mb-4">Help Us Build a Stronger Community</h3>
          <p className="text-lg text-slate-700 mb-6 max-w-3xl mx-auto">
            Are you a tenant rights organization, legal aid group, or housing advocate? We're looking for partners to help expand our resource directory and improve access to tenant protection services.
          </p>
          <div className="grid md:grid-cols-3 gap-6 mb-6 text-left">
            <div className="bg-white p-4 rounded-lg border border-blue-200">
              <h4 className="font-semibold text-slate-900 mb-2">Tenant Organizations</h4>
              <p className="text-sm text-slate-600">Add your services to our directory and connect with more tenants who need support</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-blue-200">
              <h4 className="font-semibold text-slate-900 mb-2">Legal Aid Groups</h4>
              <p className="text-sm text-slate-600">Share resources and help us provide accurate legal information to renters</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-blue-200">
              <h4 className="font-semibold text-slate-900 mb-2">Community Partners</h4>
              <p className="text-sm text-slate-600">Help us identify gaps in services and improve our platform for tenants</p>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <Button className="bg-primary hover:bg-blue-700 text-white">
              Join Our Network <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
              Contact Us
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}