import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { trpc } from "@/lib/trpc";
import { useEffect, useState } from "react";
import { useLocation, useSearch } from "wouter";
import { toast } from "sonner";

export default function Form() {
  const search = useSearch();
  const [, setLocation] = useLocation();
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [yourName, setYourName] = useState("");
  const [website, setWebsite] = useState("");
  const [country, setCountry] = useState("");
  const [category, setCategory] = useState("");
  const [productDescription, setProductDescription] = useState("");
  const [goals, setGoals] = useState("");

  const submitMutation = trpc.application.submit.useMutation({
    onSuccess: () => {
      toast.success("Application submitted successfully!");
      localStorage.removeItem("affitorEmail");
      setTimeout(() => {
        setLocation("/");
      }, 2000);
    },
    onError: (error) => {
      toast.error(`Failed to submit application: ${error.message}`);
    },
  });

  useEffect(() => {
    const params = new URLSearchParams(search);
    const emailParam = params.get("email");
    const storedEmail = localStorage.getItem("affitorEmail");
    const emailToUse = emailParam || storedEmail;

    if (emailToUse) {
      setEmail(emailToUse);
    }
  }, [search]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitMutation.mutate({
      companyName,
      yourName,
      website,
      email,
      country,
      category,
      productDescription,
      goals,
    });
  };

  const countries = [
    "Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Argentina", "Armenia", "Australia", "Austria", "Azerbaijan",
    "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan", "Bolivia",
    "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cambodia", "Cameroon", "Canada",
    "Chad", "Chile", "China", "Colombia", "Congo", "Costa Rica", "Croatia", "Cuba", "Cyprus", "Czech Republic",
    "Denmark", "Ecuador", "Egypt", "Estonia", "Ethiopia", "Finland", "France", "Germany", "Ghana", "Greece",
    "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq", "Ireland", "Israel", "Italy", "Jamaica",
    "Japan", "Jordan", "Kenya", "Kuwait", "Latvia", "Lebanon", "Libya", "Lithuania", "Malaysia", "Mexico",
    "Morocco", "Netherlands", "New Zealand", "Nigeria", "Norway", "Pakistan", "Peru", "Philippines", "Poland", "Portugal",
    "Qatar", "Romania", "Russia", "Saudi Arabia", "Singapore", "South Africa", "South Korea", "Spain", "Sweden", "Switzerland",
    "Taiwan", "Thailand", "Turkey", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Vietnam"
  ];

  const categories = [
    "AI Video Generation", "AI Image Generation", "AI Writing & Content", "AI Voice & Audio", "AI Marketing & SEO",
    "AI Customer Support", "AI Data Analytics", "AI Code Assistant", "AI Design Tools", "Productivity & Workflow",
    "Project Management", "CRM & Sales", "Email Marketing", "Social Media Management", "Developer Tools & APIs",
    "E-commerce & Retail", "FinTech & Payments", "Other"
  ];

  return (
    <div className="min-h-screen bg-white py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-blue-600 mb-4">Affitor</h1>
          <h2 className="text-3xl font-bold text-black mb-4">Application Form</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Complete the form below to join our affiliate partnership program.
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-10">
          <form onSubmit={handleSubmit} className="space-y-7">
            <div>
              <Label htmlFor="companyName" className="text-base font-semibold text-black mb-2 block">
                Company name *
              </Label>
              <Input
                id="companyName"
                type="text"
                required
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="h-12 text-base border-gray-300"
              />
            </div>

            <div>
              <Label htmlFor="yourName" className="text-base font-semibold text-black mb-2 block">
                Your name *
              </Label>
              <Input
                id="yourName"
                type="text"
                required
                value={yourName}
                onChange={(e) => setYourName(e.target.value)}
                className="h-12 text-base border-gray-300"
              />
            </div>

            <div>
              <Label htmlFor="website" className="text-base font-semibold text-black mb-2 block">
                Company website *
              </Label>
              <Input
                id="website"
                type="url"
                placeholder="https://"
                required
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="h-12 text-base border-gray-300"
              />
            </div>

            <div>
              <Label htmlFor="email" className="text-base font-semibold text-black mb-2 block">
                Contact email *
              </Label>
              <Input
                id="email"
                type="email"
                required
                readOnly
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12 text-base border-gray-300 bg-gray-50"
              />
            </div>

            <div>
              <Label htmlFor="country" className="text-base font-semibold text-black mb-2 block">
                Country
              </Label>
              <Select value={country} onValueChange={setCountry}>
                <SelectTrigger className="h-12 text-base border-gray-300">
                  <SelectValue placeholder="Select your country" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="category" className="text-base font-semibold text-black mb-2 block">
                Category
              </Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="h-12 text-base border-gray-300">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c} value={c}>
                      {c}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="productDescription" className="text-base font-semibold text-black mb-2 block">
                Product description
              </Label>
              <Textarea
                id="productDescription"
                placeholder="Briefly describe what your product does..."
                value={productDescription}
                onChange={(e) => setProductDescription(e.target.value)}
                className="min-h-24 text-base border-gray-300 resize-y"
              />
            </div>

            <div>
              <Label htmlFor="goals" className="text-base font-semibold text-black mb-2 block">
                Partnership goals
              </Label>
              <Textarea
                id="goals"
                placeholder="Share your objectives for this partnership..."
                value={goals}
                onChange={(e) => setGoals(e.target.value)}
                className="min-h-24 text-base border-gray-300 resize-y"
              />
            </div>

            <Button
              type="submit"
              disabled={submitMutation.isPending}
              className="h-12 px-8 text-base font-semibold bg-blue-600 hover:bg-blue-700"
            >
              {submitMutation.isPending ? "Submitting..." : "Submit"}
            </Button>
          </form>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-4 border-t border-gray-200 text-center">
          <p className="text-sm text-gray-600">
            We'll respond within 5-7 business days to discuss how we can accelerate your growth
          </p>
        </div>
      </div>
    </div>
  );
}

