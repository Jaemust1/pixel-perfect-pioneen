import { Sparkles } from "lucide-react";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

const Badge = ({ children, className = "" }: BadgeProps) => {
  return (
    <div className={`badge-ai ${className}`}>
      <div className="w-5 h-5 rounded bg-primary flex items-center justify-center flex-shrink-0">
        <Sparkles size={11} className="text-primary-foreground" />
      </div>
      <span className="text-sm">{children}</span>
    </div>
  );
};

export default Badge;
