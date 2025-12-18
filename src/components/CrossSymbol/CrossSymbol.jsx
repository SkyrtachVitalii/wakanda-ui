import "./CrossSymbol.css";

const CrossSymbol = ({rotating = 0}) => (
  <svg
    style={{ transform: `rotate(${rotating}deg)` }}
    className="icon-cross"
    width="35"
    height="47"
    viewBox="0 0 35 47"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g filter="url(#icon-ds_blur_md)">
      <rect
        x="7.99951"
        y="12"
        width="19"
        height="1"
        rx="0.5"
        fill="#66FCF1"
      ></rect>
      <path
        d="M17.275 8L17.2718 38.9997"
        stroke="#66FCF1"
        strokeLinecap="round"
        strokeDasharray=".75 5 3 11 6.5 3 1"
      ></path>
    </g>
    <g filter="url(#icon-ds_blur_sm)">
      <rect
        x="7.99951"
        y="12"
        width="19"
        height="1"
        rx="0.5"
        fill="#66FCF1"
      ></rect>
      <path
        d="M17.275 8L17.2718 38.9997"
        stroke="#66FCF1"
        strokeLinecap="round"
        strokeDasharray=".75 5 3 11 6.5 3 1"
      ></path>
    </g>
    <rect x="7.99951" y="12" width="19" height="1" rx="0.5" fill="white"></rect>
    <path
      d="M17.275 8L17.2718 38.9997"
      stroke="white"
      strokeLinecap="round"
      strokeDasharray=".75 5 3 11 6.5 3 1"
    ></path>
  </svg>
);

export default CrossSymbol;
