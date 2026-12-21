import { Route, Routes } from "react-router";
import HomePages from "../components/pages/HomePages/HomePages";
import Movie from "../api/movie/Movie";
import TvShow from "../api/tv show/TvShow"; // исправлено

const MainRoutes = () => {
  const routes = [
    { link: "/", element: <HomePages /> },
    { link: "movies", element: <Movie /> },
    { link: "tv-shows", element: <TvShow /> },
  ];

  return (
    <Routes>
      {routes.map((item, index) => (
        <Route path={item.link} element={item.element} key={index} />
      ))}
    </Routes>
  );
};

export default MainRoutes;
