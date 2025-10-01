import type { ISlide, State } from "../../lib/types";
import { getBg } from "../Background/background";

interface CardRendererProps extends Pick<State, "theme" | "user"> {
    slide: ISlide;
    style?: React.CSSProperties;
  }

function CardRenderer(props: CardRendererProps) {
    const { slide, user, theme, style = {} } = props;
    const { title, text, number, bullets, icon } = slide || {};

    const { background, colors } = theme;
    const { primary, secondary, accent } = colors;

    const { headshot, name, handle } = user;

    const rendererProps = {
      backgroundImage: `${getBg(background, colors)}`,
      "--primary": primary,
      "--secondary": secondary,
      "--accent": accent,
      ...style,
    } as React.CSSProperties;
    return (
      <div className="renderer-card" style={rendererProps}>
        <div className="main">
          {number && <span className="slide-number">{number}.</span>}
          {icon && <div className="slide-icon">{icon}</div>}
          <h1>{title}</h1>
          {bullets && bullets.length > 0 ? (
            <ul className="bullet-list">
              {bullets.map((bullet, idx) => (
                <li key={idx}>{bullet}</li>
              ))}
            </ul>
          ) : (
            text && <p className="text">{text}</p>
          )}
        </div>
        <div className="user">
          {headshot && <img src={headshot} className="headshot" />}
          <div>
            {name && <span className="name">{name}</span>}
            {handle && <span className="handle">@{handle}</span>}
          </div>
        </div>
      </div>
    );
  }

export default CardRenderer;