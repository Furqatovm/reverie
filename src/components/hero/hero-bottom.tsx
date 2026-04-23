const HeroBottom = () => {
    return (
      <section className="w-full px-4 py-10 md:py-20 bg-primary">
        <div className="max-w-container mx-auto">
          <div className="relative w-full h-75 sm:h-112.5 md:h-150 lg:h-175 overflow-hidden rounded-2xl md:rounded-[40px] shadow-2xl">
            <img 
              src="https://c8.alamy.com/comp/KTA7CT/a-gilded-room-in-the-tilla-kori-madrassa-the-registan-samarkand-uzbekistan-KTA7CT.jpg" 
              alt="Tilla Kori Madrassa Gilded Room"
              className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
            />
            
            <div className="absolute inset-0 bg-black/10 pointer-events-none"></div>
          </div>
        </div>
      </section>
    )
  }
  
  export default HeroBottom