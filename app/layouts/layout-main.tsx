import { Outlet } from "react-router";

export default function LayoutMain() {
  const year = new Date().getFullYear();

  return (
    <div>
      <nav>
        <h1>ini navbar</h1>
      </nav>

      <Outlet />

      <footer>
        <p>&copy; {year} Tracker Weekly</p>
      </footer>
    </div>
  );
}
