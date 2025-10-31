import { Leaderboard } from "@/components/Leaderboard";
import clubLogo1 from "@/assets/images/image-removebg-preview (3).png";
import clubLogo2 from "@/assets/images/تصميم_بدون_عنوان__1_-removebg-preview.png";
import centralLogo from "@/assets/images/logo.png";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-background-secondary">
      {/* Header */}
      <header className="border-b border-border bg-background/80 backdrop-blur-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-center gap-4 sm:gap-6 md:gap-8">
            <img 
              src={clubLogo1} 
              alt="Club Logo 1" 
              className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 lg:w-28 lg:h-28 object-contain animate-glow-pulse"
            />
            <div className="flex-1 max-w-3xl">
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center">
                <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                  SecureAPI × AI Microservices
                </span>
              </h1>
              <div className="relative flex items-center justify-center mt-8">
                <img 
                  src={centralLogo} 
                  alt="Competition Logo" 
                  className="absolute w-56 h-56 sm:w-50 sm:h-50 md:w-54 md:h-54 object-contain opacity-30 animate-glow-pulse"
                />
                
              </div>
            </div>
            <img 
              src={clubLogo2} 
              alt="Club Logo 2" 
              className="w-36 h-36 sm:w-30 sm:h-30 md:w-34 md:h-34 lg:w-38 lg:h-38 object-contain animate-glow-pulse"
            />
          </div>
          <p className="text-center text-muted-foreground mt-4 text-sm sm:text-base">
            🏆 Top Teams Qualified for the Coding Challenge
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        <Leaderboard />
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-background-secondary/50 backdrop-blur-lg mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-muted-foreground text-sm">
              Organized by{" "}
              <span className="text-primary font-semibold">
                Innoverse X GI 
              </span>
            </p>
            <p className="text-muted-foreground text-xs mt-2">
              Powered by cutting-edge technology and competitive spirit
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
