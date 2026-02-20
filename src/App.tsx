import Hero from "./components/Hero";
import About from "./components/About";
import SmoothScroll from "./providers/SmoothScroll";

const App = () => {
  return (
    <main>
      <SmoothScroll />
      <Hero />
      <About />
    </main>
  );
};

export default App;
