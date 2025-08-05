import { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { AlertTriangle, Search, CheckCircle, Phone, Scale, ExternalLink } from "lucide-react";
import { Link } from "wouter";

const legalQuestions = [
  {
    id: "rent-notice",
    question: "Did your landlord raise your rent without giving you at least 30 days notice?",
    redFlag: "yes"
  },
  {
    id: "entry-permission",
    question: "Has your landlord entered your apartment without permission or proper notice?",
    redFlag: "yes"
  },
  {
    id: "utility-shutoff",
    question: "Has your landlord shut off utilities (water, gas, electricity) to force you out?",
    redFlag: "yes"
  },
  {
    id: "repair-refusal",
    question: "Has your landlord refused to make necessary repairs that affect health and safety?",
    redFlag: "yes"
  },
  {
    id: "harassment-behavior",
    question: "Has your landlord threatened you, changed locks, or tried to force you to move?",
    redFlag: "yes"
  }
];

export default function LegalChecker() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [hasRedFlags, setHasRedFlags] = useState(false);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleAnswerChange = (questionId: string, value: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if all questions are answered
    const allAnswered = legalQuestions.every(q => answers[q.id]);
    if (!allAnswered) {
      return;
    }

    // Check for red flags
    const redFlagsDetected = legalQuestions.some(q => 
      answers[q.id] === q.redFlag
    );

    setHasRedFlags(redFlagsDetected);
    setShowResults(true);
    
    // Scroll to results after a brief delay
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start',
        inline: 'nearest'
      });
    }, 100);
  };

  const allQuestionsAnswered = legalQuestions.every(q => answers[q.id]);
  const progressPercentage = Math.round((Object.keys(answers).length / legalQuestions.length) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-900 mb-4">Is This Legal?</h2>
        <p className="text-lg text-slate-600 max-w-3xl">
          Answer these 5 questions to help determine if your landlord may be acting illegally. This tool provides general guidance only and is not legal advice.
        </p>
      </div>

      {/* Progress Indicator */}
      {Object.keys(answers).length > 0 && (
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-700">Progress</span>
            <span className="text-sm text-slate-500">{Object.keys(answers).length} of {legalQuestions.length} questions</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
      )}

      {/* Legal Questions Form */}
      <Card className="border border-slate-200 p-6 mb-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          {legalQuestions.map((question, index) => (
            <div key={question.id} className="space-y-3">
              <Label className="text-lg font-medium text-slate-900 block">
                {index + 1}. {question.question}
              </Label>
              <RadioGroup 
                value={answers[question.id] || ""} 
                onValueChange={(value) => handleAnswerChange(question.id, value)}
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="yes" id={`${question.id}-yes`} />
                  <Label htmlFor={`${question.id}-yes`} className="text-slate-700">Yes</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="no" id={`${question.id}-no`} />
                  <Label htmlFor={`${question.id}-no`} className="text-slate-700">No</Label>
                </div>
              </RadioGroup>
            </div>
          ))}

          {/* Submit Button */}
          <div className="space-y-2">
            <Button 
              type="submit" 
              className="bg-secondary hover:bg-green-700 text-white disabled:bg-gray-400"
              disabled={!allQuestionsAnswered}
            >
              Analyze My Situation <Search className="ml-2 h-4 w-4" />
            </Button>
            {!allQuestionsAnswered && (
              <p className="text-sm text-slate-500">Please answer all questions to continue</p>
            )}
          </div>
        </form>
      </Card>

      {/* Results Section */}
      {showResults && (
        <div 
          ref={resultsRef}
          className={`rounded-xl p-6 mb-6 ${
          hasRedFlags 
            ? "bg-red-50 border border-red-200" 
            : "bg-blue-50 border border-blue-200"
        }`}>
          <div className="flex items-start">
            <div className={`p-2 rounded-lg mr-4 mt-1 ${
              hasRedFlags 
                ? "bg-red-100" 
                : "bg-blue-100"
            }`}>
              {hasRedFlags ? (
                <AlertTriangle className="text-accent h-5 w-5" />
              ) : (
                <CheckCircle className="text-primary h-5 w-5" />
              )}
            </div>
            <div>
              {hasRedFlags ? (
                <>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    You may be experiencing illegal behavior. Here are your options:
                  </h3>
                  <p className="text-slate-700 mb-4">
                    Based on your answers, some of your landlord's actions may violate tenant protection laws. You have rights and options for getting help.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild className="bg-accent hover:bg-red-700 text-white">
                      <Link href="/help">
                        <Phone className="mr-2 h-4 w-4" />
                        Get Emergency Help
                      </Link>
                    </Button>
                    <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                      <Link href="/rights">
                        <Scale className="mr-2 h-4 w-4" />
                        Know Your Rights
                      </Link>
                    </Button>
                    <Button asChild variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-white">
                      <a href="tel:311">
                        <Phone className="mr-2 h-4 w-4" />
                        Call 311 to Report
                      </a>
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    Your situation may not be illegal, but you can still get support
                  </h3>
                  <p className="text-slate-700 mb-4">
                    While your situation might not involve illegal activities, you still have rights as a tenant and can access resources for support and guidance.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild className="bg-primary hover:bg-blue-700 text-white">
                      <Link href="/help">
                        Find Support Resources
                      </Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link href="/rights">
                        Learn About Your Rights
                      </Link>
                    </Button>
                  </div>
                </>
              )}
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