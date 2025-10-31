import { useState } from "react";
import { Team, mockTeams } from "@/data/mockTeams";
import { LeaderboardRow } from "./LeaderboardRow";
import { CountdownTimer } from "./CountdownTimer";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter } from "lucide-react";

export const Leaderboard = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [showQualifiedOnly, setShowQualifiedOnly] = useState(false);

  const filteredTeams = mockTeams.filter((team) => {
    const matchesSearch = team.team
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesFilter = !showQualifiedOnly || team.status === "Qualified";
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="w-full max-w-6xl mx-auto space-y-6 animate-slide-up">
      {/* Search and Filter Controls */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search teams..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-input border-border focus:border-primary transition-colors"
          />
        </div>
        <Button
          variant={showQualifiedOnly ? "default" : "outline"}
          onClick={() => setShowQualifiedOnly(!showQualifiedOnly)}
          className="gap-2"
        >
          <Filter className="w-4 h-4" />
          {showQualifiedOnly ? "All Teams" : "Qualified Only"}
        </Button>
      </div>

      {/* Leaderboard Header */}
      <div className="grid grid-cols-5 gap-4 px-4 py-3 bg-background-secondary rounded-lg border border-border">
        <div className="flex items-center justify-center font-bold text-primary text-sm uppercase tracking-wide">
          Rank
        </div>
        <div className="flex items-center font-bold text-primary text-sm uppercase tracking-wide">
          Team Name
        </div>
        <div className="flex items-center justify-center font-bold text-primary text-sm uppercase tracking-wide">
          Score
        </div>
        <div className="flex items-center justify-center font-bold text-primary text-sm uppercase tracking-wide">
          Time
        </div>
        <div className="flex items-center justify-center font-bold text-primary text-sm uppercase tracking-wide">
          Status
        </div>
      </div>

      {/* Leaderboard Rows */}
      <div className="space-y-2">
        {filteredTeams.length > 0 ? (
          filteredTeams.map((team, index) => (
            <LeaderboardRow key={team.rank} team={team} index={index} />
          ))
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            No teams found matching your criteria
          </div>
        )}
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
        <div className="bg-card/50 backdrop-blur-sm rounded-lg border border-border p-4 text-center">
          <div className="text-3xl font-bold text-primary">
            {mockTeams.length}
          </div>
          <div className="text-sm text-muted-foreground mt-1">Total Teams</div>
        </div>
        <div className="bg-card/50 backdrop-blur-sm rounded-lg border border-border p-4 text-center">
          <div className="text-3xl font-bold text-status-qualified">
            {mockTeams.filter((t) => t.status === "Qualified").length}
          </div>
          <div className="text-sm text-muted-foreground mt-1">Qualified</div>
        </div>
        <div className="bg-card/50 backdrop-blur-sm rounded-lg border border-border p-4 text-center">
          <div className="text-3xl font-bold text-secondary">
            {mockTeams[0]?.score}%
          </div>
          <div className="text-sm text-muted-foreground mt-1">Top Score</div>
        </div>
      </div>

      {/* Countdown Timer */}
      <CountdownTimer />
    </div>
  );
};
