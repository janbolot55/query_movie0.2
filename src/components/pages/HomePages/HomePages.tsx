import TopPopular from "../../../api/popular/Popular";
import Trending from "../../../api/trending/Trending";
import BanerPage from "../BanerPage/BanerPage";

const HomePages = () => {
  return (
    <div>
      <BanerPage />
      <Trending />
      <TopPopular />
    </div>
  );
};

export default HomePages;
