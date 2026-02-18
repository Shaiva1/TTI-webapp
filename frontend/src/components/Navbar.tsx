import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const [active, setActive] = useState<string | null>(null);

  const menu = {
    Men: ["Mens Trunk", "Mens Vest", "Mens Brief"],
    Women: ["Ladies Panty"],
    Kids: ["Kids Trunk", "Kids Vest", "Printed Bloomer"]
  };

  return (
    <div className="navbar-wrapper">
      <nav className="navbar">
        <div
          className="logo"
          onClick={() => {
            setActive(null);
            navigate("/");
          }}
        >
          TRIMURTI
        </div>

        <div className="nav-links">
          {Object.keys(menu).map((key) => (
            <div
              key={key}
              className="nav-item"
              onMouseEnter={() => setActive(key)}
            >
              {key}
            </div>
          ))}

          <div
            className="nav-item"
            onClick={() => {
              setActive(null);
              navigate("/about");
            }}
          >
            About
          </div>
        </div>
      </nav>

      {active && (
        <div
          className="mega-menu"
          onMouseLeave={() => setActive(null)}
        >
          <div className="mega-column">
            <h4>PRODUCTS</h4>

            {menu[active as keyof typeof menu].map((item) => (
              <div
                key={item}
                className="mega-item"
                onClick={() => {
                  setActive(null);
                  navigate(`/category/${item.replace(/ /g, "-")}`);
                }}
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Navbar;
