import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DollarSign, UserX, Scale, Wrench, ChevronDown, ChevronUp, AlertTriangle, ExternalLink, FileText } from "lucide-react";

const rightsTopics = [
  {
    id: "rent-control",
    title: "Rent Control",
    icon: DollarSign,
    bgColor: "bg-blue-100",
    iconColor: "text-primary",
    description: "Los Angeles has rent control laws that protect tenants from excessive rent increases and provide stability in housing costs.",
    explanation: "In Los Angeles, rent-controlled apartments (built before October 1978) can only have rent increased by a maximum of 3% per year. Landlords must give 30 days notice for increases under 10%, and 60 days notice for increases of 10% or more. Additionally, many newer apartments built after 1978 are subject to the Tenant Protection Act, which limits annual rent increases to 5% plus inflation, capped at 10%.",
    whatToDo: "If your rent increase exceeds legal limits, you can file a complaint with the Los Angeles Housing Department (LAHD). Document everything - keep copies of notices, lease agreements, and payment records. You may be entitled to refunds of illegal rent increases.",
    resources: [
      "LA Housing Department Rent Stabilization Division: (866) 557-7368",
      "File a complaint online at housing.lacity.org",
      "Tenant Rights Handbook (Spanish available)"
    ]
  },
  {
    id: "harassment",
    title: "Harassment",
    icon: UserX,
    bgColor: "bg-red-100",
    iconColor: "text-accent",
    description: "Landlord harassment is illegal in Los Angeles. Tenants have the right to peaceful enjoyment of their homes without intimidation.",
    explanation: "Harassment includes shutting off utilities, changing locks, entering without proper notice, threatening eviction without cause, refusing to make repairs, or creating excessive noise. In Los Angeles, landlords cannot retaliate against tenants who exercise their rights, report code violations, or join tenant organizations. The city has strong anti-harassment laws with penalties up to $10,000 per violation.",
    whatToDo: "Document all harassment incidents with dates, times, and witnesses. Take photos or videos when possible. Report harassment to LAHD immediately by filing a complaint online. You may be entitled to damages and the landlord could face criminal charges. Contact a tenant rights attorney if harassment continues.",
    complaintLink: "https://housing.lacity.gov/residents/file-a-complaint",
    resources: [
      "LAHD Anti-Harassment Unit: (866) 557-7368",
      "Emergency harassment hotline: 311",
      "Legal Aid Foundation: (800) 399-4529"
    ]
  },
  {
    id: "eviction",
    title: "Eviction Process",
    icon: Scale,
    bgColor: "bg-yellow-100",
    iconColor: "text-warning",
    description: "California has strict rules about when and how landlords can evict tenants. Know your rights in the eviction process.",
    explanation: "In Los Angeles, landlords can only evict for specific reasons: non-payment of rent, lease violations, or no-fault reasons like owner move-in or major renovations. For no-fault evictions, tenants are entitled to relocation assistance ($18,255-$25,000+ depending on bedroom count). Landlords must follow proper legal procedures - serve correct notices, wait required time periods, and file court papers. Illegal 'self-help' evictions (changing locks, shutting utilities) are criminal offenses.",
    whatToDo: "Never ignore eviction notices - you typically have 5 days to respond. Contest improper evictions in court. Apply for emergency rental assistance if behind on rent. For no-fault evictions, demand relocation assistance in writing. Seek legal help immediately - free services are available for qualified tenants.",
    resources: [
      "Stay Housed LA: (213) 252-3040",
      "LA Superior Court Self-Help Center",
      "Emergency Rental Assistance: housing.lacity.org"
    ]
  },
  {
    id: "repairs",
    title: "Repairs & Habitability",
    icon: Wrench,
    bgColor: "bg-green-100",
    iconColor: "text-secondary",
    description: "Landlords must maintain rental properties in habitable condition and make necessary repairs promptly.",
    explanation: "In Los Angeles, rental units must have working plumbing, heating, electrical systems, and be free from pest infestations. Landlords must respond to repair requests within reasonable time - emergency repairs (no heat, major leaks) within 24 hours, other repairs within 30 days. The city's Rental Housing Inspection Program requires annual inspections for many properties. Tenants cannot be charged for normal wear and tear.",
    whatToDo: "Always request repairs in writing (email, text, or letter) and keep copies. Give reasonable time for repairs, then file complaints with LAHD online if ignored. For emergency health/safety issues, call 311 immediately. You may be able to withhold rent or make repairs yourself and deduct costs in severe cases - but get legal advice first.",
    complaintLink: "https://housing.lacity.gov/residents/file-a-complaint",
    resources: [
      "LAHD Code Enforcement: 311 or (888) 482-7200",
      "Online complaint portal: lahd.lacity.org",
      "Tenant habitability guide (multiple languages)"
    ]
  }
];

export default function KnowYourRights() {
  const [expandedTopic, setExpandedTopic] = useState<string | null>(null);
  const topicRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});
  const contentRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const toggleTopic = (topicId: string) => {
    const isCurrentlyExpanded = expandedTopic === topicId;
    setExpandedTopic(isCurrentlyExpanded ? null : topicId);
    
    // Scroll to the expanded content after a brief delay to allow expansion animation
    if (!isCurrentlyExpanded) {
      setTimeout(() => {
        const contentElement = contentRefs.current[topicId];
        if (contentElement) {
          // Scroll to show the "What You Need to Know" section at the top
          contentElement.scrollIntoView({ 
            behavior: 'smooth', 
            block: 'start',
            inline: 'nearest'
          });
        }
      }, 150);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Know Your Rights</h2>
        <p className="text-lg text-slate-600 max-w-3xl">
          Learn about your tenant rights in Los Angeles. Click on each topic below to get detailed information and know what to do if these issues happen to you.
        </p>
      </div>

      {/* Rights Topic Cards */}
      <div className="space-y-4 mb-8">
        {rightsTopics.map((topic) => {
          const Icon = topic.icon;
          const isExpanded = expandedTopic === topic.id;
          
          return (
            <Card 
              key={topic.id} 
              className="border border-slate-200 overflow-hidden"
              ref={(el) => { topicRefs.current[topic.id] = el; }}
            >
              {/* Topic Header - Always Visible */}
              <div 
                className="p-6 cursor-pointer hover:bg-slate-50 transition-colors"
                onClick={() => toggleTopic(topic.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className={`${topic.bgColor} p-3 rounded-lg mr-4`}>
                      <Icon className={`${topic.iconColor} h-6 w-6`} />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-slate-900">{topic.title}</h3>
                      <p className="text-slate-600 mt-1">{topic.description}</p>
                    </div>
                  </div>
                  {isExpanded ? (
                    <ChevronUp className="h-5 w-5 text-slate-400" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-slate-400" />
                  )}
                </div>
              </div>

              {/* Expanded Content */}
              {isExpanded && (
                <CardContent className="pt-0 pb-6 px-6">
                  <div 
                    className="border-t border-slate-200 pt-6"
                    ref={(el) => { contentRefs.current[topic.id] = el; }}
                  >
                    {/* Detailed Explanation */}
                    <div className="mb-6">
                      <h4 className="text-lg font-medium text-slate-900 mb-3">What You Need to Know</h4>
                      <p className="text-slate-700 leading-relaxed">{topic.explanation}</p>
                    </div>

                    {/* What to Do Section */}
                    <div className="mb-6">
                      <div className="flex items-center mb-3">
                        <div className="bg-orange-100 p-2 rounded-lg mr-3">
                          <AlertTriangle className="text-orange-600 h-5 w-5" />
                        </div>
                        <h4 className="text-lg font-medium text-slate-900">What to Do If This Happens</h4>
                      </div>
                      <p className="text-slate-700 leading-relaxed">{topic.whatToDo}</p>
                      {topic.complaintLink && (
                        <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                          <p className="text-sm text-slate-700 mb-2">File a complaint with LA Housing Department:</p>
                          <a 
                            href={topic.complaintLink} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center text-primary hover:text-blue-700 font-medium text-sm"
                          >
                            housing.lacity.gov/residents/file-a-complaint
                            <ExternalLink className="ml-1 h-3 w-3" />
                          </a>
                        </div>
                      )}
                    </div>

                    {/* Resources Section */}
                    <div className="mb-6">
                      <h4 className="text-lg font-medium text-slate-900 mb-3">Resources & Forms</h4>
                      <ul className="space-y-2">
                        {topic.resources.map((resource, index) => (
                          <li key={index} className="flex items-start">
                            <FileText className="text-secondary h-4 w-4 mt-1 mr-3 flex-shrink-0" />
                            <span className="text-slate-700">{resource}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3">
                      <Button className="bg-accent hover:bg-red-700 text-white">
                        Get Help Now
                      </Button>
                      <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white">
                        Download Forms <ExternalLink className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          );
        })}
      </div>

      {/* Important Notice */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-4">Important Legal Notice</h3>
        <p className="text-slate-700 mb-4">
          This information is specific to Los Angeles tenant laws and provides general guidance only. Laws can change and individual situations vary. For specific legal advice about your situation, consult with a qualified tenant rights attorney or legal aid organization.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button className="bg-primary hover:bg-blue-700 text-white">
            Find Local Legal Aid <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
          <Button variant="outline">
            Download Full Rights Guide
          </Button>
        </div>
      </div>
    </div>
  );
}
