import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Users, Trophy, Gift, Copy, CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Dashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [user, setUser] = useState<any>(null);
  const [copied, setCopied] = useState(false);

  // Dummy data
  const totalRaised = 2450;
  const referralCode = user?.name ? `${user.name.toLowerCase().replace(/\s+/g, '')}2025` : "intern2025";
  
  const rewards = [
    { id: 1, title: "Bronze Badge", icon: "🥉", requirement: "$500", unlocked: true },
    { id: 2, title: "Silver Badge", icon: "🥈", requirement: "$1,500", unlocked: true },
    { id: 3, title: "Gold Certificate", icon: "🏆", requirement: "$3,000", unlocked: false },
    { id: 4, title: "Platinum Award", icon: "💎", requirement: "$5,000", unlocked: false },
  ];

  useEffect(() => {
    const userData = localStorage.getItem("internUser");
    if (!userData) {
      navigate("/");
      return;
    }
    setUser(JSON.parse(userData));
  }, [navigate]);

  const copyReferralCode = () => {
    navigator.clipboard.writeText(referralCode);
    setCopied(true);
    toast({
      title: "Copied! 📋",
      description: "Referral code copied to clipboard",
    });
    setTimeout(() => setCopied(false), 2000);
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto p-6 space-y-8">
        {/* Welcome Banner */}
        <div className="bg-gradient-primary rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-3xl font-bold mb-2">
              Welcome back, {user.name}! 👋
            </h1>
            <p className="text-white/90 text-lg">
              You're doing amazing work. Keep up the momentum!
            </p>
          </div>
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-8 translate-x-8" />
          <div className="absolute bottom-0 right-8 w-24 h-24 bg-white/5 rounded-full translate-y-4" />
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Total Raised */}
          <Card className="p-6">
            <CardContent className="p-0">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Total Raised</p>
                  <div className="flex items-baseline space-x-2">
                    <h3 className="text-3xl font-bold text-green-600">${totalRaised}</h3>
                    <Badge variant="secondary" className="bg-green-100 text-green-700">
                      +12%
                    </Badge>
                  </div>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Referrals */}
          <Card className="p-6">
            <CardContent className="p-0">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Active Referrals</p>
                  <div className="flex items-baseline space-x-2">
                    <h3 className="text-3xl font-bold text-blue-600">18</h3>
                    <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                      +3 new
                    </Badge>
                  </div>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Rank */}
          <Card className="p-6">
            <CardContent className="p-0">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Current Rank</p>
                  <div className="flex items-baseline space-x-2">
                    <h3 className="text-3xl font-bold text-purple-600">#3</h3>
                    <Badge variant="secondary" className="bg-purple-100 text-purple-700">
                      🔥 Hot
                    </Badge>
                  </div>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Trophy className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Referral Code */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Gift className="w-5 h-5 text-primary" />
                <span>Your Referral Code</span>
              </CardTitle>
              <CardDescription>
                Share this code to earn commission on donations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-3 p-4 bg-muted rounded-lg">
                <code className="flex-1 text-lg font-mono font-semibold text-primary">
                  {referralCode}
                </code>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={copyReferralCode}
                  className="shrink-0"
                >
                  {copied ? (
                    <CheckCircle className="w-4 h-4 text-green-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-3">
                💡 Tip: Share on social media for maximum reach!
              </p>
            </CardContent>
          </Card>

          {/* Rewards Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Trophy className="w-5 h-5 text-primary" />
                <span>Achievements 🏆</span>
              </CardTitle>
              <CardDescription>
                Unlock rewards as you reach fundraising milestones
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {rewards.map((reward) => (
                  <div
                    key={reward.id}
                    className={`p-4 rounded-lg border transition-all duration-300 ${
                      reward.unlocked
                        ? "border-green-200 bg-green-50"
                        : "border-border bg-muted/50"
                    }`}
                  >
                    <div className="text-center">
                      <div className="text-2xl mb-2">{reward.icon}</div>
                      <h4 className={`font-semibold text-sm ${
                        reward.unlocked ? "text-green-700" : "text-muted-foreground"
                      }`}>
                        {reward.title}
                      </h4>
                      <p className="text-xs text-muted-foreground mt-1">
                        {reward.requirement}
                      </p>
                      {reward.unlocked && (
                        <Badge variant="secondary" className="mt-2 bg-green-100 text-green-700">
                          ✓ Unlocked
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;