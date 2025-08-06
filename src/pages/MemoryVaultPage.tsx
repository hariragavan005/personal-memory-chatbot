import { Navigation } from "@/components/Navigation";
import { MemoryVault } from "@/components/MemoryVault";

const MemoryVaultPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20">
        {/* Hero Section */}
        <section className="py-20 px-6 bg-gradient-to-br from-background via-muted/20 to-background">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 gradient-accent rounded-2xl mb-8 shadow-glow animate-float">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 animate-slide-up">
              Memory <span className="text-primary">Vault</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-slide-up">
              Your digital sanctuary where precious memories, thoughts, and moments are beautifully organized and instantly accessible.
            </p>
          </div>
        </section>
        
        <MemoryVault />
      </div>
    </div>
  );
};

export default MemoryVaultPage;