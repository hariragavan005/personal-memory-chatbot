import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { ChatInterface } from "@/components/ChatInterface";
import { MemoryVault } from "@/components/MemoryVault";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
      <ChatInterface />
      <MemoryVault />
    </div>
  );
};

export default Index;
