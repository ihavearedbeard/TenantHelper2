import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, MessageSquare, Users, AlertTriangle } from "lucide-react";

export default function Contact() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Contact Us</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">
          We're here to help improve tenant rights resources and connect you with the support you need.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {/* General Inquiries */}
        <Card className="border border-slate-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-center w-12 h-12 bg-blue-100 rounded-lg mb-4">
              <Mail className="h-6 w-6 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">General Inquiries</h3>
            <p className="text-slate-600 mb-4">
              Questions about our services, partnership opportunities, or general feedback.
            </p>
            <Button className="w-full bg-primary hover:bg-blue-700">
              Send Email
            </Button>
          </CardContent>
        </Card>
        
        {/* Report Issues */}
        <Card className="border border-slate-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-center w-12 h-12 bg-red-100 rounded-lg mb-4">
              <AlertTriangle className="h-6 w-6 text-accent" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">Report Issues</h3>
            <p className="text-slate-600 mb-4">
              Found incorrect information or experiencing technical problems? Let us know.
            </p>
            <Button className="w-full bg-accent hover:bg-red-700">
              Report Issue
            </Button>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        {/* Organizations */}
        <Card className="border border-slate-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg mb-4">
              <Users className="h-6 w-6 text-secondary" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">For Organizations</h3>
            <p className="text-slate-600 mb-4">
              Tenant organizations, legal aid groups, and housing advocates - partner with us.
            </p>
            <Button className="w-full bg-secondary hover:bg-green-700">
              Partnership Info
            </Button>
          </CardContent>
        </Card>
        
        {/* Feedback */}
        <Card className="border border-slate-200">
          <CardContent className="p-6">
            <div className="flex items-center justify-center w-12 h-12 bg-purple-100 rounded-lg mb-4">
              <MessageSquare className="h-6 w-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold text-slate-900 mb-3">Feedback</h3>
            <p className="text-slate-600 mb-4">
              Help us improve by sharing your suggestions and experiences.
            </p>
            <Button className="w-full bg-purple-600 hover:bg-purple-700">
              Give Feedback
            </Button>
          </CardContent>
        </Card>
      </div>
      
      <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 mt-12">
        <h2 className="text-xl font-semibold text-slate-900 mb-3">Important Note</h2>
        <p className="text-slate-600">
          <strong>Tenant Helper does not provide legal advice.</strong> If you're facing urgent housing issues 
          or need legal assistance, please contact a qualified attorney or legal aid organization in your area. 
          Use our <a href="/help" className="text-primary hover:underline">Get Help</a> section to find local resources.
        </p>
      </div>
    </div>
  );
}