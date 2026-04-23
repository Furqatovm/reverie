import Footer from "../../components/footer";
import CreativeForm from "../../components/form/form";
import Hero from "../../components/hero/hero";
import HeroAbout from "../../components/hero/hero-about";
import HeroBottom from "../../components/hero/hero-bottom";
import ExploreInterviews from "../../components/interview-research";
import Publications from "../../components/publications/publication";

const Home = () => {
  return (
    <div>
      <div className="hero">
        <Hero />
        <HeroBottom />
        <HeroAbout />
      </div>
      <Publications />
      <ExploreInterviews />
      <CreativeForm />
      <Footer />
    </div>
  );
};

export default Home;
