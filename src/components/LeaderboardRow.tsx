import { Team } from "@/data/mockTeams";
import { Trophy, Medal, Award } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface LeaderboardRowProps {
  team: Team;
  index: number;
}

export const LeaderboardRow = ({ team, index }: LeaderboardRowProps) => {
  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Trophy className="w-6 h-6 text-rank-gold animate-glow-pulse" />;
      case 2:
        return <Medal className="w-6 h-6 text-rank-silver animate-glow-pulse" />;
      case 3:
        return <Award className="w-6 h-6 text-rank-bronze animate-glow-pulse" />;
      default:
        return <span className="text-muted-foreground font-bold">#{rank}</span>;
    }
  };

  const getRowGlow = (rank: number) => {
    switch (rank) {
      case 1:
        return "rank-glow-gold";
      case 2:
        return "rank-glow-silver";
      case 3:
        return "rank-glow-bronze";
      default:
        return "";
    }
  };

  return (
    <div
      className={cn(
        "leaderboard-row grid grid-cols-5 gap-4 p-4 rounded-lg border bg-card/50 backdrop-blur-sm",
        "animate-fade-in",
        getRowGlow(team.rank)
      )}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="flex items-center justify-center">
        {getRankIcon(team.rank)}
      </div>
      
      <div className="flex items-center font-semibold text-foreground">
        {team.team}
      </div>
      
      <div className="flex items-center justify-center">
        <span className="text-primary font-bold text-lg">{team.score}%</span>
      </div>
      
      <div className="flex items-center justify-center text-secondary">
        {team.time}
      </div>
      
      <div className="flex items-center justify-center">
        <Badge
          variant={team.status === "Qualified" ? "default" : "destructive"}
          className={cn(
            "font-semibold",
            team.status === "Qualified"
              ? "bg-status-qualified hover:bg-status-qualified"
              : "bg-status-notQualified hover:bg-status-notQualified"
          )}
        >
          {team.status}
        </Badge>
      </div>
    </div>
  );
};
