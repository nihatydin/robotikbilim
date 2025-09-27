import {Link} from "react-router-dom";
import logoDark from "../../assets/img/logo-dark.png";
import logoLight from "../../assets/img/favicon.ico";

// eslint-disable-next-line react/prop-types
const LogoDark = ({light}) => {
  return (
    <Link to="/">
      <div className="flex items-center gap-2">
        <img
          src={light ? logoLight : logoDark}
          alt="AIMass"
          width="96"
          height="24"
        />
        <span className="text-white text-2xl font-bold">Robotik Bilim</span>
      </div>
    </Link>
  );
};

export default LogoDark;
