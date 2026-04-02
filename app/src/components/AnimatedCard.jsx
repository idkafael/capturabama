export function AnimatedCard({
  children,
  className = '',
  innerBg = 'bg-background/90',
  centerContent = false,
  prominentBorder = false,
}) {
  const contentClass = centerContent
    ? 'relative z-10 flex min-h-0 w-full flex-1 flex-col items-center justify-center text-center'
    : 'relative z-10'
  const staticBorderClass = prominentBorder
    ? 'absolute inset-0 rounded-2xl border-2 border-gold/50'
    : 'absolute inset-0 rounded-2xl border border-gold/15'
  return (
    <div className={`relative rounded-2xl overflow-hidden ${className}`}>
      <div className="absolute inset-0 rounded-2xl">
        <div className={staticBorderClass} />
        <div className="absolute -inset-[1px] rounded-2xl overflow-hidden">
          <div
            className="absolute inset-[-150%] animate-border-spin"
            style={{
              background: 'conic-gradient(from 0deg, transparent 0%, transparent 70%, #C41E3A 78%, #E63946 82%, #C41E3A 86%, transparent 94%, transparent 100%)',
            }}
          />
        </div>
        <div className={`absolute inset-[1px] rounded-[14px] ${innerBg} backdrop-blur-md`} />
      </div>
      <div className={contentClass}>{children}</div>
    </div>
  )
}
