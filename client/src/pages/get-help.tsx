import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AlertTriangle, Gavel, Users, Landmark, DollarSign, Phone, Globe, Search, Info } from "lucide-react";

const emergencyResources = [
  {
    title: "National Hotlines",
    contacts: [
      { type: "phone", value: "1-800-RENT-HELP" },
      { type: "phone", value: "211 (Local Resources)" }
    ]
  },
  {
    title: "Emergency Legal Aid",
    contacts: [
      { type: "website", value: "LegalAid.org" },
      { type: "website", value: "TenantsUnion.org" }
    ]
  }
];

const helpCategories = [
  {
    title: "Legal Aid Organizations",
    icon: Gavel,
    bgColor: "bg-blue-100",
    iconColor: "text-primary",
    borderColor: "border-primary",
    organizations: [
      {
        name: "Metro Legal Aid Society",
        description: "Free legal services for low-income tenants",
        phone: "(555) 123-LEGAL",
        website: "metrolegalaid.org"
      },
      {
        name: "State Bar Legal Clinic",
        description: "Reduced-fee legal consultations",
        phone: "(555) 456-HELP",
        website: "statebar.org/clinic"
      }
    ]
  },
  {
    title: "Tenant Organizations",
    icon: Users,
    bgColor: "bg-green-100",
    iconColor: "text-secondary",
    borderColor: "border-secondary",
    organizations: [
      {
        name: "City Tenants Union",
        description: "Advocacy and education for tenant rights",
        phone: "(555) 789-UNION",
        website: "citytenantsunion.org"
      },
      {
        name: "Housing Justice Coalition",
        description: "Community organizing and support",
        phone: "(555) 321-JUST",
        website: "housingjustice.org"
      }
    ]
  },
  {
    title: "Government Resources",
    icon: Landmark,
    bgColor: "bg-yellow-100",
    iconColor: "text-warning",
    borderColor: "border-warning",
    organizations: [
      {
        name: "Housing Authority",
        description: "Public housing and rental assistance",
        phone: "(555) 654-HOUSE",
        website: "housingauthority.gov"
      },
      {
        name: "Code Enforcement",
        description: "Report housing violations and unsafe conditions",
        phone: "(555) 987-CODE",
        website: "city.gov/code-enforcement"
      }
    ]
  },
  {
    title: "Financial Assistance",
    icon: DollarSign,
    bgColor: "bg-purple-100",
    iconColor: "text-purple-600",
    borderColor: "border-purple-600",
    organizations: [
      {
        name: "Emergency Rental Assistance",
        description: "Help with past-due rent and utilities",
        phone: "(555) 111-RENT",
        website: "rentalassistance.gov"
      },
      {
        name: "Community Action Agency",
        description: "Utility assistance and housing counseling",
        phone: "(555) 222-ACTION",
        website: "communityaction.org"
      }
    ]
  }
];

export default function GetHelp() {
  const [searchLocation, setSearchLocation] = useState("");

  const handleLocationSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement location-based search functionality
    console.log("Searching for resources in:", searchLocation);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Get Help Now</h2>
        <p className="text-lg text-slate-600 max-w-3xl">
          Find legal assistance, tenant organizations, and emergency resources to help with your housing situation.
        </p>
      </div>

      {/* Emergency Resources */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 mb-8">
        <div className="flex items-center mb-4">
          <div className="bg-red-100 p-3 rounded-lg mr-4">
            <AlertTriangle className="text-accent h-6 w-6" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900">Emergency Situations</h3>
        </div>
        <p className="text-slate-700 mb-4">
          If you're facing immediate eviction, utility shutoffs, or unsafe living conditions:
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {emergencyResources.map((resource, index) => (
            <Card key={index} className="border border-red-200">
              <CardContent className="p-4">
                <h4 className="font-semibold text-slate-900 mb-2">{resource.title}</h4>
                <div className="space-y-2 text-sm">
                  {resource.contacts.map((contact, contactIndex) => (
                    <div key={contactIndex} className="flex items-center">
                      {contact.type === "phone" ? (
                        <Phone className="text-accent mr-2 h-4 w-4" />
                      ) : (
                        <Globe className="text-accent mr-2 h-4 w-4" />
                      )}
                      <span>{contact.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Help Categories */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {helpCategories.map((category) => {
          const Icon = category.icon;
          return (
            <Card key={category.title} className="border border-slate-200">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <div className={`${category.bgColor} p-3 rounded-lg mr-4`}>
                    <Icon className={`${category.iconColor} h-6 w-6`} />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900">{category.title}</h3>
                </div>
                <div className="space-y-4">
                  {category.organizations.map((org, index) => (
                    <div key={index} className={`border-l-4 ${category.borderColor} pl-4`}>
                      <h4 className="font-medium text-slate-900">{org.name}</h4>
                      <p className="text-sm text-slate-600 mb-2">{org.description}</p>
                      <div className="text-sm space-y-1">
                        <div className="flex items-center">
                          <Phone className="text-slate-400 mr-2 h-4 w-4" />
                          <span>{org.phone}</span>
                        </div>
                        <div className="flex items-center">
                          <Globe className="text-slate-400 mr-2 h-4 w-4" />
                          <span>{org.website}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Location-Based Help */}
      <Card className="border border-slate-200 p-6">
        <h3 className="text-xl font-semibold text-slate-900 mb-4">Find Local Resources</h3>
        <p className="text-slate-600 mb-4">
          Enter your ZIP code or city to find tenant assistance programs in your area:
        </p>
        <form onSubmit={handleLocationSearch} className="flex gap-3 mb-4">
          <Input
            type="text"
            placeholder="Enter ZIP code or city"
            value={searchLocation}
            onChange={(e) => setSearchLocation(e.target.value)}
            className="flex-1"
          />
          <Button type="submit" className="bg-primary hover:bg-blue-700 text-white">
            Search <Search className="ml-2 h-4 w-4" />
          </Button>
        </form>
        <p className="text-sm text-slate-500 flex items-center">
          <Info className="mr-1 h-4 w-4" />
          Results will include legal aid organizations, tenant unions, and government assistance programs specific to your location.
        </p>
      </Card>
    </div>
  );
}
