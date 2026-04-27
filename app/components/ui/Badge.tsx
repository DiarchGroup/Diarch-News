interface BadgeProps {
  label: string;
  color?: string;
  variant?: 'outline' | 'filled' | 'subtle';
  size?: 'sm' | 'md';
  pulse?: boolean;
}

export default function Badge({
  label,
  color = 'var(--color-brand-crimson)',
  variant = 'subtle',
  size = 'md',
  pulse = false,
}: BadgeProps) {
  const sizeClasses = size === 'sm' ? 'text-[0.625rem] px-1.5 py-0.5' : 'text-xs px-2 py-0.5';

  const variantStyles = {
    filled: {
      backgroundColor: color,
      color: 'white',
    },
    outline: {
      border: `1px solid ${color}`,
      color: color,
    },
    subtle: {
      backgroundColor: `${color}15`,
      color: color,
    },
  };

  return (
    <span
      className={`inline-flex items-center gap-1 rounded font-bold tracking-wider uppercase ${sizeClasses} ${
        pulse ? 'badge-breaking' : ''
      }`}
      style={variantStyles[variant]}
    >
      {pulse && (
        <span
          className="w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: variant === 'filled' ? 'white' : color }}
        />
      )}
      {label}
    </span>
  );
}
