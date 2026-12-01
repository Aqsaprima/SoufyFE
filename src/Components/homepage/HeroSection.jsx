function HeroSection() {
  return (
    <div>
      <img src="hero.png" alt="" className="w-full" />
      <div className="absolute top-1/2 right-1/5 left-1/2 flex flex-col gap-6 text-left text-xl font-bold text-black">
        <h1 className="text-6xl">Listen to the amazing music sound.</h1>
        <p>experience music like never before.</p>
        <button className="h-15 w-60 cursor-pointer rounded-2xl bg-black text-white duration-300 hover:scale-105">
          Shopping Now
        </button>
      </div>
    </div>
  );
}
export default HeroSection;
