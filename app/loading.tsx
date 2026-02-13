export default function Loading() {
  return (
    <div className="fixed inset-0 bg-primary-dark z-[200] flex flex-col items-center justify-center gap-8">
      <div className="relative w-24 h-24">
        {/* Animated Architectural Square */}
        <div className="absolute inset-0 border border-white/20 animate-[spin_10s_linear_infinite]" />
        <div className="absolute inset-0 border-t-2 border-accent animate-[spin_3s_ease-in-out_infinite]" />
        
        {/* Inner Diamond */}
        <div className="absolute inset-6 border border-white/40 rotate-45 animate-[pulse_2s_ease-in-out_infinite]" />
      </div>
      
      <div className="flex flex-col items-center gap-2">
        <span className="text-xl font-light tracking-[0.5em] text-white">ECONEVA</span>
        <div className="h-[1px] w-12 bg-accent/50 animate-[width_2s_ease-in-out_infinite]" />
      </div>
    </div>
  );
}
