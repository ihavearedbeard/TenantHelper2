import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DollarSign, Shield, Home, ShieldQuestion, ExternalLink, CheckCircle } from "lucide-react";

const rightsCategories = [
  {
    title: "Rent & Payment Rights",
    icon: DollarSign,
    bgColor: "bg-blue-100",
    iconColor: "text-primary",
    rights: [
      "Rent cannot be increased without proper notice (usually 30-60 days)",
      "Late fees must be reasonable and specified in lease",
      "You have the right to pay rent in the method specified in lease",
      "Receipts must be provided for cash payments"
    ]
  },
  {
    title: "Security Deposit Rights",
    icon: Shield,
    bgColor: "bg-green-100",
    iconColor: "text-secondary",
    rights: [
      "Deposits must be returned within 14-30 days (varies by state)",
      "Itemized list required for any deductions",
      "Normal wear and tear cannot be deducted",
      "Interest may be required on deposits (check local laws)"
    ]
  },
  {
    title: "Habitability Rights",
    icon: Home,
    bgColor: "bg-yellow-100",
    iconColor: "text-warning",
    rights: [
      "Working plumbing, heating, and electrical systems",
      "Protection from pests and infestations",
      "Adequate locks and security measures",
      "Prompt repairs for essential services"
    ]
  },
  {
    title: "Privacy Rights",
    icon: ShieldQuestion,
    bgColor: "bg-purple-100",
    iconColor: "text-purple-600",
    rights: [
      "24-48 hour notice required for non-emergency entry",
      "Entry only at reasonable hours (usually 8 AM - 6 PM)",
      "Landlord cannot enter without notice except emergencies",
      "Right to change locks with landlord permission"
    ]
  }
];

export default function KnowYourRights() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Know Your Rights</h2>
        <p className="text-lg text-slate-600 max-w-3xl">
          Understanding your rights as a tenant is crucial for protecting yourself from illegal practices and ensuring fair treatment.
        </p>
      </div>

      {/* Rights Categories */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {rightsCategories.map((category) => {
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
                <ul className="space-y-3 text-slate-700">
                  {category.rights.map((right, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="text-secondary h-4 w-4 mt-1 mr-3 flex-shrink-0" />
                      <span>{right}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* State-Specific Resources */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Important Note</h3>
        <p className="text-slate-700 mb-4">
          Tenant rights vary significantly by state and city. The information above provides general guidelines, but you should always check your local laws for specific requirements.
        </p>
        <Button className="bg-primary hover:bg-blue-700 text-white">
          Find Local Resources <ExternalLink className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
