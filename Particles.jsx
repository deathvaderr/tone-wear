export default function Particles() {
  const particles = Array.from({ length: 40 });

  return (
    <>
      {particles.map((_, i) => (
        <div
          key={i}
          className="fixed w-[3px] h-[3px] bg-white/20 rounded-full animate-float"
          style={{
            left: `${Math.random() * 100}vw`,
            animationDuration: `${5 + Math.random() * 10}s`,
          }}
        />
      ))}
    </>
  );
}