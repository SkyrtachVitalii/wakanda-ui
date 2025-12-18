import "./Header.css";

const Header = ({ onMenuClick }) => {
  return (
    <nav className="header-nav">
      <div className="logo">
        <img src="/logo.svg" alt="Logo" width={175} height={56} />
      </div>

      <div 
        className="menu-icon" 
        onClick={onMenuClick}
        style={{ cursor: "pointer" }}
      >
        <div className="menu-icon__layer menu-icon__layer-1">
          <svg
            width="56"
            height="56"
            viewBox="0 0 56 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="4"
              y="4"
              width="48"
              height="48"
              rx="5"
              fill="#08110A"
              fillOpacity="0.6"
            ></rect>
          </svg>
        </div>

        <div className="menu-icon__layer menu-icon__layer-2">
          <svg
            width="56"
            height="56"
            viewBox="0 0 56 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="4.5"
              y="4.5"
              width="47"
              height="47"
              rx="4.5"
              stroke="#66FCF1"
              strokeOpacity="0.8"
            ></rect>
          </svg>
        </div>

        <div className="menu-icon__layer menu-icon__layer-3">
          <svg
            width="56"
            height="56"
            viewBox="0 0 56 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2.39267 15.6985L15.0241 2.53775C15.967 1.55535 17.2698 0.999998 18.6314 0.999998L50 1C52.7614 1 55 3.23858 55 6L55 35.279C55 36.597 54.4796 37.8617 53.5519 38.798L38.9672 53.519C38.0282 54.4668 36.7494 55 35.4153 55L6 55C3.23857 55 0.999998 52.7614 0.999998 50L0.999999 19.1607C0.999999 17.8702 1.49902 16.6296 2.39267 15.6985Z"
              stroke="#66FCF1"
              strokeOpacity="0.2"
            ></path>
          </svg>
        </div>

        <div className="menu-icon__svg">
          <svg
            className="icon-menu"
            width="33"
            height="28"
            viewBox="0 0 33 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M6 6H27.3333V10H6V14H27.3333V18H6V22H27.3333"
              stroke="currentColor"
            ></path>
          </svg>
        </div>
      </div>
    </nav>
  );
};

export default Header;