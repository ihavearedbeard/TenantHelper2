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

      {/* Quick Stats */}
      <Card className="border border-slate-200 p-6 mb-8">
        <h3 className="text-lg font-semibold text-slate-900 mb-6 text-center">Why Tenant Rights Matter</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">36%</div>
            <p className="text-slate-600 text-sm">of renters face illegal rent increases annually</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-secondary mb-2">$2.4B</div>
            <p className="text-slate-600 text-sm">in wrongfully withheld security deposits</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-warning mb-2">78%</div>
            <p className="text-slate-600 text-sm">of tenants don't know their basic rights</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
