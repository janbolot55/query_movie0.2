import React, { useState } from "react";
import { IoSearchSharp } from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";
import scss from "./Header.module.scss";
import logo from "../../../assets/logo.png";
import SearchModal from "../../../api/search/SearchModal";

const Header = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  return (
    <header className={scss.headerWrapper}>
      <div className="container">
        <div className={scss.header}>
          <div className={scss.logo}>
            <img src={logo} alt="CinemaHub logo" />
            <h1>CinemaHub</h1>
          </div>

          <nav className={scss.nav}>
            <Link to="/">Главная</Link>
            <Link to="/movies">Фильмы</Link>
            <Link to="/tv-shows">TV шоу</Link>
            <Link to="/inject">Inject</Link>
          </nav>

          <div className={scss.searchInput} onClick={handleOpenModal}>
            <input type="text" placeholder="поиск фильмов, сериалов" readOnly />
            <button>
              <IoSearchSharp />
            </button>
          </div>

          <div className={scss.headerButtons}>
            <button onClick={() => navigate("/login")}>Войти</button>
            <button onClick={() => navigate("/register")}>Регистрация</button>
          </div>
        </div>
      </div>

      {isModalOpen && <SearchModal onClose={handleCloseModal} />}
    </header>
  );
};

export default Header;
