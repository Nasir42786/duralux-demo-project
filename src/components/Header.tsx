import menu from "../assets/align-left.svg";
import plus from "../assets/plus.svg";
import search from "../assets/search.svg";
import us from "../assets/us.svg";
import maximize from "../assets/maximize.svg";
import moon from "../assets/moon.svg";
import clock from "../assets/clock.svg";
import bell from "../assets/bell.svg";
import photo from "../assets/1.png";

const Header = () => {
  return (
    <div>
      <header>
        <div>
          {/* header left */}
          <div>
            <div>
              <a>
                <i>
                  <img src={menu} />
                </i>
              </a>
            </div>
            <div>
              <div>
                <div>
                  <a href="">
                    <i>
                      <img src={plus} />
                    </i>
                  </a>
                </div>
                <div>
                  <a href=""> Mega Menu </a>
                </div>
              </div>
            </div>
          </div>

          {/* header right */}
          <div>
            <div>
              <div>
                <a href="">
                  <i>
                    <img src={search} />
                  </i>
                </a>
              </div>
              <div>
                <a href="">
                  <img src={us} />
                </a>
              </div>
              <div>
                <div>
                  <a href="">
                    <i>
                      <img src={maximize} />
                    </i>
                  </a>
                </div>
              </div>
              <div>
                <a href="">
                  <i>
                    <img src={moon} />
                  </i>
                </a>
              </div>
              <div>
                <a href="">
                  <i>
                    <img src={clock} />
                  </i>
                  <span>2</span>
                </a>
              </div>
              <div>
                <a href="">
                  <i>
                    <img src={bell} />
                  </i>
                  <span>3</span>
                </a>
              </div>
              <div>
                <a href="">
                  <img src={photo} alt="" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
