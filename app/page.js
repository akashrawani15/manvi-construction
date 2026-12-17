import TopBar from "../components/TopBar";
import Header from "../components/Header";
import Hero from "../components/Hero";
import FeatureStrip from "../components/FeatureStrip";
import JharkhandStrip from "../components/JharkhandStrip";
import AboutServices from "../components/AboutServices";
import FeaturedProjects from "../components/FeaturedProjects";
import WhyChooseUs from "../components/WhyChooseUs";
import CtaBanner from "../components/CtaBanner";
import Footer from "../components/Footer";

export default function Home() {
  return <><TopBar/><Header/><main><Hero/><FeatureStrip/><JharkhandStrip/><AboutServices/><FeaturedProjects/><WhyChooseUs/><CtaBanner/></main><Footer/></>;
}
