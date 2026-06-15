const ShootingStars = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      <div className="shooting-star shooting-star-1" />
      <div className="shooting-star shooting-star-2" />
      <div className="shooting-star shooting-star-3" />
      <div className="absolute top-20 left-[10%] h-32 w-32 rounded-full bg-emerald-400/10 blur-3xl" />
      <div className="absolute bottom-10 right-[12%] h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl" />
    </div>
  );
};

export default ShootingStars;
