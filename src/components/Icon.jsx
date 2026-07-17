import React from 'react';
import * as Lucide from 'lucide-react';

export default function Icon({ name, className = '', style = {} }) {
  if (!name) return null;

  // Convert kebab-case names like "layout-dashboard" to CamelCase "LayoutDashboard"
  const camelName = name
    .split('-')
    .map((part) => {
      // Handle edge cases like "3" in "bar-chart-3" or "2" in "check-circle-2"
      if (!isNaN(part)) return part;
      return part.charAt(0).toUpperCase() + part.slice(1);
    })
    .join('');

  const LucideIcon = Lucide[camelName];

  if (!LucideIcon) {
    // Return a default fallback icon instead of throwing an error
    return <Lucide.HelpCircle className={className} style={style} size={18} />;
  }

  return <LucideIcon className={className} style={style} size={18} />;
}
