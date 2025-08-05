import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { AlertTriangle, Search } from "lucide-react";
import { Link } from "wouter";

const issueTypes = [
  { value: "rent-increase", label: "Unexpected rent increase" },
  { value: "deposit-issues", label: "Security deposit problems" },
  { value: "entry-issues", label: "Landlord entering without permission" },
  { value: "repair-issues", label: "Repairs not being made" },
  { value: "eviction-issues", label: "Eviction threats or procedures" },
  { value: "other", label: "Other issue" }
];

const noticeOptions = [
  { value: "no-notice", label: "No notice or less than 30 days" },
  { value: "30-days", label: "30 days notice" },
  { value: "60-days", label: "60+ days notice" }
];

const moveoutOptions = [
  { value: "recent", label: "Less than 30 days ago" },
  { value: "30-60-days", label: "30-60 days ago" },
  { value: "over-60-days", label: "More than 60 days ago" }
];

export default function LegalChecker() {
  const [issueType, setIssueType] = useState("");
  const [noticeType, setNoticeType] = useState("");
  const [moveoutTime, setMoveoutTime] = useState("");
  const [showResults, setShowResults] = useState(false);
  const [resultMessage, setResultMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let message = "";

    if (issueType === "rent-increase") {
      if (noticeType === "no-notice") {
        message = "Rent increases typically require 30-60 days notice depending on your state. An increase without proper notice may be illegal. Contact a tenant rights organization for help.";
      } else if (noticeType === "30-days") {
        message = "While 30 days notice is standard, check your state laws as some require 60+ days for certain increases. The amount of increase may also be regulated.";
      } else {
        message = "Proper notice appears to have been given, but check if your area has rent control or limits on increase amounts.";
      }
    } else if (issueType === "deposit-issues") {
      if (moveoutTime === "over-60-days") {
        message = "Most states require security deposits to be returned within 30 days. Your landlord may be violating the law by not returning your deposit.";
      } else {
        message = "Check your state's specific timeframe for deposit returns. Keep records of all communications with your landlord.";
      }
    } else {
      message = "Your situation may involve illegal landlord practices. Consider contacting a tenant rights organization for guidance specific to your issue.";
    }

    setResultMessage(message);
    setShowResults(true);
  };

  const showFollowUp = issueType === "rent-increase" || issueType === "deposit-issues";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Is This Legal?</h2>
        <p className="text-lg text-slate-600 max-w-3xl">
          Answer a few questions to get guidance on whether your landlord's actions might be illegal. This tool provides general guidance only and is not legal advice.
        </p>
      </div>

      {/* Checker Tool */}
      <Card className="border border-slate-200 p-6 mb-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Question 1 */}
          <div>
            <Label className="text-lg font-medium text-slate-900 mb-3 block">
              What type of issue are you experiencing?
            </Label>
            <RadioGroup value={issueType} onValueChange={setIssueType}>
              {issueTypes.map((option) => (
                <div key={option.value} className="flex items-center space-x-2">
                  <RadioGroupItem value={option.value} id={option.value} />
                  <Label htmlFor={option.value} className="text-slate-700">{option.label}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {/* Follow-up Questions */}
          {showFollowUp && (
            <div>
              {issueType === "rent-increase" && (
                <div>
                  <Label className="text-lg font-medium text-slate-900 mb-3 block">
                    How much notice did you receive?
                  </Label>
                  <RadioGroup value={noticeType} onValueChange={setNoticeType}>
                    {noticeOptions.map((option) => (
                      <div key={option.value} className="flex items-center space-x-2">
                        <RadioGroupItem value={option.value} id={option.value} />
                        <Label htmlFor={option.value} className="text-slate-700">{option.label}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              )}

              {issueType === "deposit-issues" && (
                <div>
                  <Label className="text-lg font-medium text-slate-900 mb-3 block">
                    When did you move out?
                  </Label>
                  <RadioGroup value={moveoutTime} onValueChange={setMoveoutTime}>
                    {moveoutOptions.map((option) => (
                      <div key={option.value} className="flex items-center space-x-2">
                        <RadioGroupItem value={option.value} id={option.value} />
                        <Label htmlFor={option.value} className="text-slate-700">{option.label}</Label>
                      </div>
                    ))}
                  </RadioGroup>
                </div>
              )}
            </div>
          )}

          {/* Submit Button */}
          <Button 
            type="submit" 
            className="bg-secondary hover:bg-green-700 text-white"
            disabled={!issueType}
          >
            Check Legality <Search className="ml-2 h-4 w-4" />
          </Button>
        </form>
      </Card>

      {/* Results Section */}
      {showResults && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6 mb-6">
          <div className="flex items-start">
            <div className="bg-yellow-100 p-2 rounded-lg mr-4 mt-1">
              <AlertTriangle className="text-warning h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">This May Be Illegal</h3>
              <p className="text-slate-700 mb-4">{resultMessage}</p>
              <div className="space-x-4">
                <Button asChild className="bg-accent hover:bg-red-700 text-white">
                  <Link href="/help">Get Help Now</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/rights">Learn More About Rights</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Disclaimer */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-slate-900 mb-3">Important Disclaimer</h3>
        <p className="text-slate-700 text-sm">
          This tool provides general guidance only and should not be considered legal advice. Laws vary by state and locality. For specific legal situations, please consult with a qualified attorney or legal aid organization.
        </p>
      </div>
    </div>
  );
}
