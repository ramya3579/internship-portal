import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { User, Mail, ArrowRight, Building } from "lucide-react";

import { db } from "@/firebase";  // <-- Import Firestore db
import { collection, addDoc, Timestamp } from "firebase/firestore"; // <-- Firestore functions

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [university, setUniversity] = useState("");
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email && university) {
      try {
        // Save to Firestore
        await addDoc(collection(db, "interns"), {
          name,
          email,
          university,
          createdAt: Timestamp.now()
        });

        // Optional localStorage for dummy auth
        localStorage.setItem("internUser", JSON.stringify({ name, email, university }));

        toast({
          title: "Account Created Successfully! 🎉",
          description: `Welcome to Intern Portal, ${name}! Let's start fundraising!`,
        });

        navigate("/dashboard");
      } catch (error) {
        console.error("Error adding document: ", error);
        toast({
          title: "Signup Failed",
          description: "Something went wrong while creating your account.",
          variant: "destructive",
        });
      }
    } else {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-secondary p-4">
      <div className="w-full max-w-md space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-button">
              <span className="text-white font-bold text-xl">IP</span>
            </div>
          </div>
          <h1 className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Join Intern Portal
          </h1>
          <p className="text-muted-foreground mt-2">
            Create your account and start your fundraising journey! 🌟
          </p>
        </div>

        {/* Signup Form */}
        <Card className="p-6">
          <CardHeader className="space-y-1 text-center pb-4">
            <CardTitle className="text-2xl">Create Account</CardTitle>
            <CardDescription>
              Sign up to access your personalized intern dashboard
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-sm font-medium">
                  Full Name *
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="name"
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-10 h-12 rounded-lg border-border/50 focus:border-primary"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium">
                  Email Address *
                </Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10 h-12 rounded-lg border-border/50 focus:border-primary"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="university" className="text-sm font-medium">
                  University/College *
                </Label>
                <div className="relative">
                  <Building className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="university"
                    type="text"
                    placeholder="Enter your university name"
                    value={university}
                    onChange={(e) => setUniversity(e.target.value)}
                    className="pl-10 h-12 rounded-lg border-border/50 focus:border-primary"
                    required
                  />
                </div>
              </div>

              <Button
                type="submit"
                variant="hero"
                className="w-full h-12 text-base"
              >
                Create Account & Start
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>

            {/* Login Link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link
                  to="/"
                  className="font-medium text-primary hover:text-primary/80 transition-colors"
                >
                  Sign in here
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center text-sm text-muted-foreground">
          <p>Full Stack Developer Internship - Round 1 Task</p>
          <p className="mt-1">Demo portal for fundraising activities</p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
