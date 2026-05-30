import { MemeProvider } from "./context/MemeContext.jsx";
import MemeGenerator from "./components/MemeGenerator.jsx";

export default function App() {
  return (
    <MemeProvider>
      <MemeGenerator />
    </MemeProvider>
  );
}
