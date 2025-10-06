import { Outlet } from "react-router";

export const AppLayout = () => {
  return (
    <div>
      <header>
        <h1>Dashboard</h1>
      </header>
      <section id="scrollable">
        <Outlet />
      </section>
      <footer>
        <p>This is a footer</p>
      </footer>
    </div>
  );
};
