import { NavLink, Outlet } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <>
      <header>
        <div>Logo</div>
        <nav>
          <NavLink to={"/"}>Home</NavLink>
          <NavLink to={"/archive"}>Archive</NavLink>
          <NavLink to={"/saved"}>Saved news</NavLink>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>

      <footer>
        <div>Logo</div>
      </footer>
    </>
  );
}

export default App;
