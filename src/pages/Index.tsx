import Hero from "@/components/Hero";
import Dashboard from "@/components/Dashboard";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  Home, 
  Building,
  AlertCircle,
  Bell,
  Users,
  DollarSign,
  UserCheck
} from "lucide-react";

const Index = () => {
  const [currentView, setCurrentView] = useState<'home' | 'dashboard'>('home');

  const navigationItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Header */}
      <header className="bg-card/80 backdrop-blur-sm border-b border-border/50 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                <Building className="w-6 h-6 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold text-foreground">Resitrack</h1>
            </div>

            {/* Navigation */}
            <nav className="flex items-center gap-2">
              {navigationItems.map((item) => (
                <Button
                  key={item.id}
                  variant={currentView === item.id ? "default" : "ghost"}
                  onClick={() => setCurrentView(item.id as 'home' | 'dashboard')}
                  className="flex items-center gap-2"
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        {currentView === 'home' && <Hero />}
        {currentView === 'dashboard' && <Dashboard />}
      </main>

      {/* Quick Access Features (only shown on home) */}
      {currentView === 'home' && (
        <section className="py-20 bg-muted/20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                Everything Your Society Needs
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                From maintenance billing to visitor management, streamline every aspect 
                of your residential community with our comprehensive platform.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: DollarSign,
                  title: "Maintenance Billing",
                  description: "Automated billing, payment tracking, and financial reports",
                  color: "text-success"
                },
                {
                  icon: AlertCircle, 
                  title: "Complaint Management",
                  description: "Track, assign, and resolve resident complaints efficiently",
                  color: "text-warning"
                },
                {
                  icon: Bell,
                  title: "Notice Board",
                  description: "Instant announcements and important society updates",
                  color: "text-primary"
                },
                {
                  icon: UserCheck,
                  title: "Visitor Management", 
                  description: "Digital visitor logs and enhanced security protocols",
                  color: "text-secondary"
                }
              ].map((feature, index) => (
                <div key={index} className="group">
                  <div className="bg-card rounded-xl p-8 shadow-card card-hover h-full border border-border/50">
                    <div className={`w-16 h-16 rounded-xl bg-gradient-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <feature.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-3">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-16">
              <Button 
                size="lg" 
                className="btn-hero"
                onClick={() => setCurrentView('dashboard')}
              >
                Explore Dashboard
              </Button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Index;