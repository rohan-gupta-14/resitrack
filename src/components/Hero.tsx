import { Building, Shield, Users, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-society.jpg";

const Hero = () => {
  const features = [
    {
      icon: Building,
      title: "Maintenance Management",
      description: "Streamlined billing and payment tracking"
    },
    {
      icon: Shield,
      title: "Visitor Management", 
      description: "Digital logs and security protocols"
    },
    {
      icon: Users,
      title: "Resident Portal",
      description: "Easy communication and updates"
    },
    {
      icon: FileText,
      title: "Notice Board",
      description: "Instant announcements and notices"
    }
  ];

  return (
    <section className="relative min-h-screen bg-gradient-hero flex items-center overflow-hidden">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Modern residential society" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-hero opacity-90"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-bold text-primary-foreground mb-6 leading-tight">
            Smart Housing Society Management
            </h1>
            <p className="text-xl md:text-2xl text-primary-foreground/90 mb-8 max-w-3xl mx-auto leading-relaxed">
              Complete management platform for residential housing societies. 
              Streamline maintenance, complaints, notices, and communication all in one place.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button className="btn-hero">
                Get Started Today
              </Button>
              <Button className="btn-secondary">
                Watch Demo
              </Button>
            </div>
          </div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="bg-card/10 backdrop-blur-sm border border-primary-foreground/20 rounded-xl p-6 text-center card-hover"
              >
                <div className="w-16 h-16 bg-primary-foreground/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-primary-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-primary-foreground/80 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;