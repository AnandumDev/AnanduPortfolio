import {
  Boxes,
  Code2,
  Database,
  Globe,
  Layers,
  Layout,
  LayoutDashboard,
  Server,
  ShieldCheck,
  Webhook,
  Wrench,
} from "lucide-react";

const iconMap = {
  Globe,
  Layers,
  Code2,
  LayoutDashboard,
  Webhook,
  Boxes,
  ShieldCheck,
  Layout,
  Server,
  Database,
  Wrench,
};

export function DynamicIcon({ name, className = "h-5 w-5" }) {
  const IconComponent = iconMap[name] || Code2;
  return <IconComponent className={className} />;
}
