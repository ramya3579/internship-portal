import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { LogOut, Trophy, BarChart3 } from "lucide-react";

const Header = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link 
            to="/dashboard" 
            className="flex items-center space-x-2 font-semibold text-xl bg-gradient-primary bg-clip-text text-transparent"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <span className="text-white font-bold text-sm">IP</span>
            </div>
            <span>Intern Portal</span>
          </Link>
        </div>

        <nav className="flex items-center space-x-1">
          <Button
            variant={isActive("/dashboard") ? "default" : "ghost"}
            size="sm"
            asChild
          >
            <Link to="/dashboard" className="flex items-center space-x-2">
              <BarChart3 className="w-4 h-4" />
              <span>Dashboard</span>
            </Link>
          </Button>
          
          <Button
            variant={isActive("/leaderboard") ? "default" : "ghost"}
            size="sm"
            asChild
          >
            <Link to="/leaderboard" className="flex items-center space-x-2">
              <Trophy className="w-4 h-4" />
              <span>Leaderboard</span>
            </Link>
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            asChild
          >
            <Link to="/" className="flex items-center space-x-2">
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
};

export default Header;