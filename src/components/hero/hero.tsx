import { Button } from "antd";
import { btnBaseStyle } from "../../styles";

const Hero = () => {
  return (
    <section className="bg-primary w-full min-h-100 flex items-start py-16">
      <div className="max-w-small-container mx-auto px-6 w-full flex flex-col md:flex-row justify-between items-start text-navlink-color gap-10">
        {/* text--navlink-color ishlatildi */}
        <h1 className="text--navlink-color text-[2.5rem] md:text-[3.5rem] font-medium leading-tight w-full md:w-[50%]">
          Explore Central Asia's Intangible Heritage
        </h1>

        <div className="w-full md:w-[45%] flex flex-col items-start gap-8">
          <p className="text--navlink-color font-light md:text-[1.5rem] leading-relaxed">
            Discover a vibrant platform dedicated to documenting and sharing the
            region's intangible cultural heritage through research, art, music,
            and stories.
          </p>

          <Button size="large" style={btnBaseStyle}>
            Learn more
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
