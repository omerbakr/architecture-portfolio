import Hero from "./components/Hero";
import SmoothScroll from "./providers/SmoothScroll";

const App = () => {
  return (
    <main>
      <SmoothScroll />
      <Hero />
    </main>
  );
};

export default App;
