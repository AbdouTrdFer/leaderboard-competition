export interface Team {
  rank: number;
  team: string;
  score: number;
  time: string;
  status: "Qualified" | "Not Qualified";
}

export const mockTeams: Team[] = [
  { rank: 1, team: "AI_Secures", score: 98, time: "3m 45s", status: "Qualified" },
  { rank: 2, team: "CyberKnights", score: 95, time: "4m 10s", status: "Qualified" },
  { rank: 3, team: "MicroMinds", score: 93, time: "5m 00s", status: "Qualified" },
  { rank: 4, team: "DataGuardians", score: 88, time: "5m 32s", status: "Qualified" },
  { rank: 5, team: "CodeSentinels", score: 82, time: "6m 15s", status: "Qualified" },
  { rank: 6, team: "QuantumCoders", score: 79, time: "6m 45s", status: "Qualified" },
  { rank: 7, team: "NeuralNet", score: 76, time: "7m 02s", status: "Qualified" },
  { rank: 8, team: "SecureStack", score: 73, time: "7m 28s", status: "Qualified" },
  { rank: 9, team: "ByteDefenders", score: 70, time: "7m 55s", status: "Not Qualified" },
  { rank: 10, team: "CloudNinjas", score: 68, time: "8m 12s", status: "Not Qualified" },
  { rank: 11, team: "APIWarriors", score: 65, time: "8m 40s", status: "Not Qualified" },
  { rank: 12, team: "MLMasters", score: 62, time: "9m 05s", status: "Not Qualified" },
  { rank: 13, team: "CryptoHunters", score: 58, time: "9m 32s", status: "Not Qualified" },
  { rank: 14, team: "DeployDynamos", score: 55, time: "10m 15s", status: "Not Qualified" },
  { rank: 15, team: "SystemSages", score: 51, time: "10m 48s", status: "Not Qualified" },
];
