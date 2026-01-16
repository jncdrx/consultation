import { Canvas } from "@react-three/fiber";
import { Experience } from "./components/Experience";
import { Interface } from "./components/Interface";
import { ConfiguratorProvider } from "./context/Configurator";

function App() {
  return (
    <ConfiguratorProvider>
      <Canvas>
        <Experience />
      </Canvas>
      <Interface />
    </ConfiguratorProvider>
  );
}

export default App;
