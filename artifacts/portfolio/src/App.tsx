import { Switch, Route, Router as WouterRouter, useRoute } from "wouter";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import ProjectDetail from "@/pages/ProjectDetail";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import CclivePage from "@/pages/CclivePage";
import ObedvePage from "@/pages/ObedvePage";
import IowaPage from "@/pages/IowaPage";
import VougalPage from "@/pages/VougalPage";
import NotFound from "@/pages/not-found";

function Router() {
  const [onHome] = useRoute("/");
  return (
    <>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/projects/:slug" component={ProjectDetail} />
        <Route path="/about" component={About} />
        <Route path="/contact" component={Contact} />
        <Route path="/stories/cclive" component={CclivePage} />
        <Route path="/stories/obedve" component={ObedvePage} />
        <Route path="/stories/iowa" component={IowaPage} />
        <Route path="/stories/vougal" component={VougalPage} />
        <Route component={NotFound} />
      </Switch>
      {!onHome && <Footer />}
    </>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Router />
    </WouterRouter>
  );
}

export default App;
