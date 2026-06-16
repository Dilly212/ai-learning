type Size = "sm" | "md" | "lg";

const sizes: Record<Size, string> = {
  sm: "h-8 w-8",
  md: "h-14 w-14",
  lg: "h-20 w-20",
};

export default function LoadingSpinner({ size = "md" }: { size?: Size }) {
  return (
    <div
      className={`relative ${sizes[size]}`}
      role="status"
      aria-label="Loading"
    >
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="absolute inset-0"
          style={{
            clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
            backgroundColor: "var(--accent)",
            animation: "spinner-pulse 1.4s ease-in-out infinite",
            animationDelay: `${i * 220}ms`,
            transform: `rotate(${i * 120}deg)`,
            opacity: 0.15,
          }}
        />
      ))}
    </div>
  );
}
