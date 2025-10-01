import { ReactNode } from "react";
import { Card } from "./ui/card";

interface SectionProps {
  title: string;
  children: ReactNode;
  bgColor?: string;
  icon?: ReactNode;
}

const Section = ({ title, children, bgColor = "bg-card", icon }: SectionProps) => {
  return (
    <section className="py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <Card className={`${bgColor} p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in-up`}>
          <div className="flex items-center gap-3 mb-6">
            {icon && <div className="text-primary">{icon}</div>}
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              {title}
            </h2>
          </div>
          <div className="prose prose-lg max-w-none text-foreground/90">
            {children}
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Section;
