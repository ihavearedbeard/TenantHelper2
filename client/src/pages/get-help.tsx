import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertTriangle, Phone, Mail, Globe, MapPin, Filter } from "lucide-react";

// Resource directory data
const resourceDirectory = [
  // Legal Aid Organizations
  {
    id: 1,
    name: "Legal Aid Foundation of Los Angeles",
    description: "Free legal services for low-income tenants including eviction defense, habitability issues, and discrimination cases",
    type: "legal-aid",
    zipCodes: ["90001", "90002", "90003", "90004", "90005", "90006", "90007", "90008", "90010", "90011"],
    languages: ["english", "spanish"],
    phone: "(800) 399-4529",
    email: "intake@lafla.org",
    website: "https://lafla.org"
  },
  {
    id: 2,
    name: "Neighborhood Legal Services",
    description: "Tenant rights advocacy and legal representation for housing issues",
    type: "legal-aid",
    zipCodes: ["90012", "90013", "90014", "90015", "90017", "90019", "90020", "90021"],
    languages: ["english", "spanish", "korean"],
    phone: "(213) 896-5211",
    email: "info@nlsla.org",
    website: "https://nlsla.org"
  },
  {
    id: 3,
    name: "Public Counsel Law Center",
    description: "Pro bono legal services for housing and tenant rights issues",
    type: "legal-aid",
    zipCodes: ["90028", "90029", "90031", "90032", "90033", "90034", "90035", "90036"],
    languages: ["english", "spanish"],
    phone: "(213) 385-2977",
    email: "housing@publiccounsel.org",
    website: "https://publiccounsel.org"
  },
  
  // Tenant Organizations
  {
    id: 4,
    name: "Los Angeles Tenants Union",
    description: "Tenant organizing, education, and advocacy for renters' rights across LA",
    type: "tenant-org",
    zipCodes: ["90001", "90002", "90003", "90004", "90005", "90006", "90007", "90008"],
    languages: ["english", "spanish"],
    phone: "(213) 387-8432",
    email: "info@latenantsunion.org",
    website: "https://latenantsunion.org"
  },
  {
    id: 5,
    name: "Strategic Actions for a Just Economy (SAJE)",
    description: "Community organizing for housing justice and tenant rights in South LA",
    type: "tenant-org",
    zipCodes: ["90007", "90011", "90037", "90044", "90047", "90062"],
    languages: ["english", "spanish"],
    phone: "(213) 745-9961",
    email: "tenants@saje.net",
    website: "https://saje.net"
  },
  {
    id: 6,
    name: "Koreatown Immigrant Workers Alliance",
    description: "Tenant rights and housing advocacy serving the Korean community",
    type: "tenant-org",
    zipCodes: ["90005", "90006", "90010", "90020", "90057"],
    languages: ["english", "korean", "spanish"],
    phone: "(213) 738-9050",
    email: "housing@kiwa.org",
    website: "https://kiwa.org"
  },
  
  // Government Resources
  {
    id: 7,
    name: "LA Housing Department (LAHD)",
    description: "Code enforcement, rent stabilization, and tenant complaint resolution",
    type: "government",
    zipCodes: ["90001", "90002", "90003", "90004", "90005", "90006", "90007", "90008", "90010", "90011", "90012", "90013", "90014", "90015", "90017", "90019", "90020", "90021"],
    languages: ["english", "spanish", "korean", "chinese"],
    phone: "(866) 557-7368",
    email: "housing.lahd@lacity.org",
    website: "https://housing.lacity.org"
  },
  {
    id: 8,
    name: "LA City Attorney's Office - Tenant Protection Unit",
    description: "Enforcement of tenant protection laws and landlord accountability",
    type: "government",
    zipCodes: ["90001", "90002", "90003", "90004", "90005", "90006", "90007", "90008", "90010", "90011", "90012", "90013", "90014", "90015", "90017", "90019", "90020", "90021"],
    languages: ["english", "spanish"],
    phone: "(213) 978-8340",
    email: "tpu.info@lacity.org",
    website: "https://atty.lacity.org"
  },
  
  // Financial Assistance
  {
    id: 9,
    name: "Emergency Rental Assistance Program (ERAP)",
    description: "Financial assistance for past-due rent and utilities",
    type: "financial",
    zipCodes: ["90001", "90002", "90003", "90004", "90005", "90006", "90007", "90008", "90010", "90011", "90012", "90013", "90014", "90015", "90017", "90019", "90020", "90021"],
    languages: ["english", "spanish", "korean", "chinese"],
    phone: "(833) 223-7368",
    email: "info@erap.lacity.org",
    website: "https://erap.lacity.org"
  },
  {
    id: 10,
    name: "Community Action Partnership",
    description: "Utility assistance, housing counseling, and emergency financial aid",
    type: "financial",
    zipCodes: ["90028", "90029", "90031", "90032", "90033", "90034", "90035", "90036"],
    languages: ["english", "spanish"],
    phone: "(323) 881-1300",
    email: "services@capla.org",
    website: "https://capla.org"
  }
];

const emergencyResources = [
  {
    title: "Emergency Hotlines",
    contacts: [
      { type: "phone", value: "311 - City Services", link: "tel:311" },
      { type: "phone", value: "(866) 557-7368 - LAHD", link: "tel:8665577368" }
    ]
  },
  {
    title: "Crisis Legal Aid",
    contacts: [
      { type: "phone", value: "(800) 399-4529 - LAFLA", link: "tel:8003994529" },
      { type: "website", value: "StayHousedLA.org", link: "https://stayhousedla.org" }
    ]
  }
];

export default function GetHelp() {
  const [selectedZipCode, setSelectedZipCode] = useState<string>("");
  const [selectedLanguage, setSelectedLanguage] = useState<string>("");
  const [selectedType, setSelectedType] = useState<string>("");

  // Get unique values for filter options
  const uniqueZipCodes = [...new Set(resourceDirectory.flatMap(r => r.zipCodes))].sort();
  const uniqueLanguages = [...new Set(resourceDirectory.flatMap(r => r.languages))].sort();
  const uniqueTypes = [...new Set(resourceDirectory.map(r => r.type))].sort();

  // Filter resources based on selected criteria
  const filteredResources = useMemo(() => {
    return resourceDirectory.filter(resource => {
      if (selectedZipCode && selectedZipCode !== "all" && !resource.zipCodes.includes(selectedZipCode)) return false;
      if (selectedLanguage && selectedLanguage !== "all" && !resource.languages.includes(selectedLanguage)) return false;
      if (selectedType && selectedType !== "all" && resource.type !== selectedType) return false;
      return true;
    });
  }, [selectedZipCode, selectedLanguage, selectedType]);

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      'legal-aid': 'Legal Aid',
      'tenant-org': 'Tenant Organization',
      'government': 'Government',
      'financial': 'Financial Assistance'
    };
    return labels[type] || type;
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      'legal-aid': 'bg-blue-100 text-blue-700',
      'tenant-org': 'bg-green-100 text-green-700',
      'government': 'bg-yellow-100 text-yellow-700',
      'financial': 'bg-purple-100 text-purple-700'
    };
    return colors[type] || 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Get Help Now</h2>
        <p className="text-lg text-slate-600 max-w-3xl">
          Find tenant assistance resources in Los Angeles. Use the filters below to find organizations that serve your area and speak your language.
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
                      <a href={contact.link} className="text-accent hover:underline">
                        {contact.value}
                      </a>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Filters */}
      <Card className="border border-slate-200 p-6 mb-8">
        <div className="flex items-center mb-4">
          <Filter className="text-primary mr-2 h-5 w-5" />
          <h3 className="text-lg font-semibold text-slate-900">Filter Resources</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">ZIP Code</label>
            <Select value={selectedZipCode} onValueChange={setSelectedZipCode}>
              <SelectTrigger>
                <SelectValue placeholder="Select ZIP code" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All ZIP codes</SelectItem>
                {uniqueZipCodes.map(zip => (
                  <SelectItem key={zip} value={zip}>{zip}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Language</label>
            <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
              <SelectTrigger>
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All languages</SelectItem>
                {uniqueLanguages.map(lang => (
                  <SelectItem key={lang} value={lang}>
                    {lang.charAt(0).toUpperCase() + lang.slice(1)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Type of Help</label>
            <Select value={selectedType} onValueChange={setSelectedType}>
              <SelectTrigger>
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All types</SelectItem>
                {uniqueTypes.map(type => (
                  <SelectItem key={type} value={type}>{getTypeLabel(type)}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Results */}
      <div className="mb-4">
        <h3 className="text-xl font-semibold text-slate-900 mb-2">
          Available Resources ({filteredResources.length})
        </h3>
        <p className="text-slate-600">
          {(selectedZipCode && selectedZipCode !== "all") || 
           (selectedLanguage && selectedLanguage !== "all") || 
           (selectedType && selectedType !== "all")
            ? "Showing filtered results" 
            : "Showing all resources"}
        </p>
      </div>

      {/* Resource Cards */}
      <div className="grid gap-6">
        {filteredResources.map((resource) => (
          <Card key={resource.id} className="border border-slate-200 hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row md:items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="text-xl font-semibold text-slate-900">{resource.name}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(resource.type)}`}>
                      {getTypeLabel(resource.type)}
                    </span>
                  </div>
                  <p className="text-slate-700 mb-4">{resource.description}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
                <div>
                  <h5 className="font-medium text-slate-900 mb-2">Contact Information</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center">
                      <Phone className="text-slate-400 mr-2 h-4 w-4" />
                      <span>{resource.phone}</span>
                    </div>
                    <div className="flex items-center">
                      <Mail className="text-slate-400 mr-2 h-4 w-4" />
                      <span>{resource.email}</span>
                    </div>
                    <div className="flex items-center">
                      <Globe className="text-slate-400 mr-2 h-4 w-4" />
                      <a href={resource.website} target="_blank" rel="noopener noreferrer" 
                         className="text-primary hover:underline">
                        Visit Website
                      </a>
                    </div>
                  </div>
                </div>
                <div>
                  <h5 className="font-medium text-slate-900 mb-2">Service Details</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center">
                      <MapPin className="text-slate-400 mr-2 h-4 w-4" />
                      <span>ZIP codes: {resource.zipCodes.slice(0, 3).join(", ")}
                        {resource.zipCodes.length > 3 && ` +${resource.zipCodes.length - 3} more`}
                      </span>
                    </div>
                    <div className="flex items-center">
                      <Globe className="text-slate-400 mr-2 h-4 w-4" />
                      <span>Languages: {resource.languages.map(lang => 
                        lang.charAt(0).toUpperCase() + lang.slice(1)
                      ).join(", ")}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild size="sm" className="bg-primary hover:bg-blue-700 text-white flex-1 sm:flex-none">
                  <a href={`tel:${resource.phone.replace(/[^\d]/g, '')}`}>
                    <Phone className="mr-2 h-4 w-4" />
                    Call Now
                  </a>
                </Button>
                <Button asChild size="sm" variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-white flex-1 sm:flex-none">
                  <a href={`mailto:${resource.email}`}>
                    <Mail className="mr-2 h-4 w-4" />
                    Send Email
                  </a>
                </Button>
                <Button asChild size="sm" variant="outline" className="flex-1 sm:flex-none">
                  <a href={resource.website} target="_blank" rel="noopener noreferrer">
                    <Globe className="mr-2 h-4 w-4" />
                    Visit Website
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredResources.length === 0 && (
        <Card className="border border-slate-200 p-8 text-center">
          <p className="text-slate-600 mb-4">No resources found matching your criteria.</p>
          <Button 
            onClick={() => {
              setSelectedZipCode("all");
              setSelectedLanguage("all");
              setSelectedType("all");
            }}
            variant="outline"
          >
            Clear Filters
          </Button>
        </Card>
      )}
    </div>
  );
}