import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Home, Scale, HelpCircle, Phone, Menu, MapPin, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { scrollToTop } from "@/hooks/use-scroll-to-top";

const navigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "Know Your Rights", href: "/rights", icon: Scale },
  { name: "Is This Legal?", href: "/checker", icon: HelpCircle },
  { name: "Get Help Now", href: "/help", icon: Phone },
];

const locations = [
  { value: "los-angeles", name: "Los Angeles", available: true },
  { value: "boston", name: "Boston", available: false },
  { value: "new-york", name: "New York", available: false },
  { value: "san-francisco", name: "San Francisco", available: false },
];

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState("los-angeles");

  const isActive = (href: string) => {
    if (href === "/") return location === "/";
    return location.startsWith(href);
  };

  return (
    <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 py-3">
          {/* Logo/Brand */}
          <Link href="/" onClick={scrollToTop} className="flex items-center space-x-3 flex-shrink-0">
            <div className="bg-primary text-white p-2.5 rounded-lg">
              <Home className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Tenant Helper</h1>
              <p className="text-xs text-slate-600 hidden sm:block">Know Your Rights. Get Support</p>
            </div>
          </Link>
          
          {/* Desktop Navigation & Location */}
          <div className="hidden lg:flex items-center space-x-8">
            {/* Navigation Links */}
            <nav className="flex items-center space-x-6">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={scrollToTop}
                  className={`font-medium transition-colors py-2 ${
                    isActive(item.href)
                      ? "text-primary border-b-2 border-primary"
                      : "text-slate-600 hover:text-primary"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </nav>
            
            {/* Location Picker */}
            <div className="flex items-center bg-slate-50 px-3 py-2 rounded-lg border border-slate-200">
              <MapPin className="h-4 w-4 text-slate-500 mr-2 flex-shrink-0" />
              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger className="w-[120px] border-none shadow-none focus:ring-0 text-sm bg-transparent p-0 h-auto">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((loc) => (
                    <SelectItem 
                      key={loc.value} 
                      value={loc.value}
                      disabled={!loc.available}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className={!loc.available ? "text-slate-400" : ""}>{loc.name}</span>
                        {!loc.available && (
                          <span className="text-xs text-slate-400 ml-2">Coming Soon</span>
                        )}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          
          {/* Tablet Navigation - shows nav but location in mobile menu */}
          <nav className="hidden md:flex lg:hidden space-x-6">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={scrollToTop}
                className={`font-medium transition-colors text-sm ${
                  isActive(item.href)
                    ? "text-primary"
                    : "text-slate-600 hover:text-primary"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>
          
          {/* Mobile Menu Button */}
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[320px] sm:w-[400px]">
              {/* Mobile Header */}
              <div className="mb-8 mt-6">
                <h2 className="text-lg font-semibold text-slate-900 mb-4">Navigation</h2>
                
                {/* Mobile Location Picker */}
                <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                  <label className="block text-sm font-medium text-slate-700 mb-3">Choose Your Location</label>
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 text-slate-500 mr-3 flex-shrink-0" />
                    <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                      <SelectTrigger className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {locations.map((loc) => (
                          <SelectItem 
                            key={loc.value} 
                            value={loc.value}
                            disabled={!loc.available}
                          >
                            <div className="flex items-center justify-between w-full">
                              <span className={!loc.available ? "text-slate-400" : ""}>{loc.name}</span>
                              {!loc.available && (
                                <span className="text-xs text-slate-400 ml-2">Coming Soon</span>
                              )}
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>
              
              <nav className="flex flex-col space-y-4">
                {navigation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        scrollToTop();
                      }}
                      className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                        isActive(item.href)
                          ? "text-primary bg-blue-50"
                          : "text-slate-600 hover:bg-slate-100"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}