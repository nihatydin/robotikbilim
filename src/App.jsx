import {Route, Routes} from "react-router-dom";
import About from "./pages/common/About";
import Home_02 from "./pages/home/Home_02";
import Contact from "./pages/common/Contact";
import Error_404 from "./pages/common/Error_404";
import Login from "./pages/common/Login";
import Signup from "./pages/common/Signup";
import Team from "./pages/common/team/Team";
import useJOSAnimation from "./hooks/useJOSAnimation";
import Layout from "./components/layout/Layout";
import Privacy from "./pages/common/Privacy";

function App() {
  // Init JOS Animation
  useJOSAnimation();

  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home_02 />} />
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />

          <Route path="team" element={<Team />} />
          <Route path="error-404" element={<Error_404 />} />
          <Route path="*" element={<Error_404 />} />
        </Route>
        <Route path="privacy" element={<Privacy />} />
      </Routes>
    </>
  );
}

export default App;
