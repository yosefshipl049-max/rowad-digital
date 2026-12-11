
import Hero from "./Hero";
import HomeAbout from "./HomeAbout";
import HomeBlog from "./HomeBlog";
import HomeGoals from "./HomeGoals";
import HomeServices from "./HomeServices";

export default function Home() {
  return (
    <>
      <Hero />
      <HomeAbout />
      <HomeGoals/>
      <HomeServices/>
      <HomeBlog/>
    </>
  );
}
