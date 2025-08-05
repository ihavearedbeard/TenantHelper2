import { Link } from "wouter";
import { Home } from "lucide-react";
import { scrollToTop } from "@/hooks/use-scroll-to-top";

export default function Footer() {
  return (
    <footer className="bg-slate-800 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-primary p-2 rounded-lg">
                <Home className="h-5 w-5" />
              </div>
              <span className="text-xl font-bold">Tenant Helper</span>
            </div>
            <p className="text-slate-300 text-sm">
              Empowering tenants with knowledge and resources to protect their rights and find assistance when needed.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><Link href="/privacy" onClick={scrollToTop} className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/contact" onClick={scrollToTop} className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link href="/about" onClick={scrollToTop} className="hover:text-white transition-colors">About</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Disclaimer</h4>
            <p className="text-slate-300 text-sm">
              This website provides general information only and is not a substitute for legal advice. Consult with a qualified attorney for specific legal matters.
            </p>
          </div>
        </div>
        <div className="border-t border-slate-700 pt-6 text-center text-sm text-slate-400">
          <p>&copy; 2025 Tenant Helper. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}