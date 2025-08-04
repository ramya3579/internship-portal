import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy, Medal, Award, Crown } from "lucide-react";

const Leaderboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);

  // Dummy leaderboard data
  const leaderboardData = [
    { rank: 1, name: "Sarah Johnson", referralCode: "sarah2025", totalRaised: 4250, badge: "crown" },
    { rank: 2, name: "Alex Chen", referralCode: "alex2025", totalRaised: 3850, badge: "gold" },
    { rank: 3, name: user?.name || "You", referralCode: user?.name ? `${user.name.toLowerCase().replace(/\s+/g, '')}2025` : "intern2025", totalRaised: 2450, badge: "silver", isCurrentUser: true },
    { rank: 4, name: "Mike Rodriguez", referralCode: "mike2025", totalRaised: 2100, badge: "bronze" },
    { rank: 5, name: "Emma Wilson", referralCode: "emma2025", totalRaised: 1890, badge: "participant" },
  ];

  useEffect(() => {
    const userData = localStorage.getItem("internUser");
    if (!userData) {
      navigate("/");
      return;
    }
    setUser(JSON.parse(userData));
  }, [navigate]);

  const getBadgeIcon = (badge: string, rank: number) => {
    switch (badge) {
      case "crown":
        return <Crown className="w-6 h-6 text-yellow-500" />;
      case "gold":
        return <Trophy className="w-6 h-6 text-yellow-600" />;
      case "silver":
        return <Medal className="w-6 h-6 text-gray-500" />;
      case "bronze":
        return <Award className="w-6 h-6 text-amber-600" />;
      default:
        return <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-xs font-bold">{rank}</div>;
    }
  };

  const getRankColor = (rank: number) => {
    switch (rank) {
      case 1:
        return "bg-gradient-to-r from-yellow-400 to-yellow-600 text-white";
      case 2:
        return "bg-gradient-to-r from-gray-300 to-gray-500 text-white";
      case 3:
        return "bg-gradient-to-r from-amber-400 to-amber-600 text-white";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            🏆 Leaderboard
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            See how you rank among fellow interns in fundraising achievements
          </p>
        </div>

        {/* Top 3 Podium */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {leaderboardData.slice(0, 3).map((intern, index) => {
            const podiumOrder = [1, 0, 2]; // Second, First, Third for visual effect
            const actualPosition = podiumOrder.indexOf(index);
            const heights = ["h-32", "h-40", "h-28"];
            
            return (
              <div key={intern.rank} className={`order-${actualPosition}`}>
                <Card className={`text-center ${intern.isCurrentUser ? 'ring-2 ring-primary' : ''}`}>
                  <CardContent className="p-6">
                    <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 ${getRankColor(intern.rank)}`}>
                      {getBadgeIcon(intern.badge, intern.rank)}
                    </div>
                    <h3 className="font-bold text-lg mb-1">
                      {intern.isCurrentUser && <span className="text-primary">👤 </span>}
                      {intern.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">{intern.referralCode}</p>
                    <div className="space-y-2">
                      <p className="text-2xl font-bold text-green-600">${intern.totalRaised}</p>
                      <Badge variant={intern.rank === 1 ? "default" : "secondary"} className={intern.rank === 1 ? "bg-yellow-500 hover:bg-yellow-600" : ""}>
                        Rank #{intern.rank}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>

        {/* Full Leaderboard Table */}
        <Card className="max-w-4xl mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Trophy className="w-5 h-5 text-primary" />
              <span>Complete Rankings</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {leaderboardData.map((intern) => (
                <div
                  key={intern.rank}
                  className={`flex items-center justify-between p-4 rounded-lg transition-all duration-300 hover:shadow-md ${
                    intern.isCurrentUser 
                      ? 'bg-primary/5 border-2 border-primary/20' 
                      : 'bg-muted/50 border border-transparent hover:border-border'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getRankColor(intern.rank)}`}>
                      <span className="font-bold">{intern.rank}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">
                        {intern.isCurrentUser && <span className="text-primary">👤 </span>}
                        {intern.name}
                        {intern.isCurrentUser && <span className="text-primary ml-1">(You)</span>}
                      </h4>
                      <p className="text-sm text-muted-foreground">{intern.referralCode}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-xl font-bold text-green-600">${intern.totalRaised}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      {getBadgeIcon(intern.badge, intern.rank)}
                      {intern.rank <= 3 && (
                        <Badge variant="secondary" className="text-xs">
                          Top {intern.rank}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Motivational Section */}
        <Card className="max-w-2xl mx-auto bg-gradient-secondary border-none">
          <CardContent className="p-6 text-center">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-xl font-bold mb-2">Keep Climbing!</h3>
            <p className="text-muted-foreground">
              You're just <span className="font-semibold text-primary">${leaderboardData[1].totalRaised - (user ? 2450 : 0)}</span> away from 2nd place!
              <br />
              Share your referral code to boost your ranking.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Leaderboard;