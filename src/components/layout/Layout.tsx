import MainRoutes from "../../routes/MainRoutes";
import Header from "./header/Header";
import scss from "./Layout.module.scss";

const Layout = () => {
  return (
    <div className={scss.layout}>
      <Header />
      <main className={scss.content}>
        <MainRoutes />
      </main>
      <footer className={scss.footer}>
        <p>© 2025 MyMovie App</p>
      </footer>
    </div>
  );
};

export default Layout;
