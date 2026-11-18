import { useEffect } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import SiteFooter from "@/components/SiteFooter";
import Home from "@/pages/Home";
import ProjectDetail from "@/pages/ProjectDetail";
import About from "@/pages/About";
import ArtistStatement from "@/pages/ArtistStatement";
import Category from "@/pages/Category";
import CclivePage from "@/pages/CclivePage";
import ObedvePage from "@/pages/ObedvePage";
import IowaPage from "@/pages/IowaPage";
import VougalPage from "@/pages/VougalPage";
import LanyPage from "@/pages/LanyPage";
import PorscheCupBrazilPage from "@/pages/PorscheCupBrazilPage";
import NotFound from "@/pages/not-found";

/** Client-side routing keeps the scroll position of the page you left, so a
 *  link followed from deep inside a story opens the next page halfway down. */
function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return null;
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/projects/:slug" component={ProjectDetail} />
        <Route path="/about" component={About} />
        <Route path="/artist-statement" component={ArtistStatement} />
        <Route path="/stories/cclive" component={CclivePage} />
        <Route path="/stories/obedve" component={ObedvePage} />
        <Route path="/stories/iowa" component={IowaPage} />
        <Route path="/stories/vougal" component={VougalPage} />
        <Route path="/stories/lany031918" component={LanyPage} />
        <Route path="/stories/porsche-cup-brazil" component={PorscheCupBrazilPage} />
        {/* Categories claim the top level, so this has to stay last — it would
            otherwise swallow every single-segment path above it. */}
        <Route path="/:slug" component={Category} />
        <Route component={NotFound} />
      </Switch>
      <SiteFooter />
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
