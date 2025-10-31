import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

interface TimeLeft {
  hours: number;
  minutes: number;
  seconds: number;
}

export const CountdownTimer = () => {
  // Set target date - adjust this to your event date
  const targetDate = new Date("2025-11-15T00:00:00").getTime();
  
  const calculateTimeLeft = (): TimeLeft => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      return { hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((difference % (1000 * 60)) / 1000),
    };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center gap-2 relative group">
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-xl blur-xl animate-glow-pulse" />
        <div className="relative bg-gradient-to-br from-card via-card to-background-secondary border-2 border-primary/30 rounded-xl p-4 sm:p-6 min-w-[70px] sm:min-w-[100px] transition-all duration-300 group-hover:border-primary/50 group-hover:scale-105">
          <div className="text-3xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-br from-primary via-secondary to-primary bg-clip-text text-transparent animate-fade-in">
            {value.toString().padStart(2, '0')}
          </div>
        </div>
      </div>
      <span className="text-xs sm:text-sm font-medium text-muted-foreground uppercase tracking-wider">
        {label}
      </span>
    </div>
  );

  return (
    <div className="w-full mt-8 animate-slide-up">
      <div className="relative overflow-hidden rounded-2xl border-2 border-primary/30 bg-gradient-to-br from-background via-background-secondary to-background p-6 sm:p-8">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 animate-pulse" />
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-secondary/10 rounded-full blur-3xl" />
        
        <div className="relative z-10 space-y-6">
          {/* Header */}
          <div className="flex items-center justify-center gap-3 mb-4">
            <Clock className="w-6 h-6 text-primary animate-pulse" />
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-center">
              <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                Next Challenge Release
              </span>
            </h3>
            <Clock className="w-6 h-6 text-primary animate-pulse" />
          </div>

          {/* Countdown */}
          <div className="flex justify-center items-center gap-2 sm:gap-4 md:gap-6 flex-wrap">
            <TimeUnit value={timeLeft.hours} label="Hours" />
            <span className="text-2xl sm:text-4xl font-bold text-primary/50 animate-pulse">:</span>
            <TimeUnit value={timeLeft.minutes} label="Minutes" />
            <span className="text-2xl sm:text-4xl font-bold text-primary/50 animate-pulse">:</span>
            <TimeUnit value={timeLeft.seconds} label="Seconds" />
          </div>

          {/* Footer message */}
          <div className="text-center pt-4">
            <p className="text-sm sm:text-base text-muted-foreground">
              ⚡ Prepare your team for the ultimate challenge
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
