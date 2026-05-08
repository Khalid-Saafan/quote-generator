import { LuCircleX } from "react-icons/lu";
import styles from "./Tooltip.module.scss";
import { BiCheckCircle } from "react-icons/bi";
import { useIsMobile } from "../hooks/useIsMobile";
import clsx from "clsx";

const ICON_MAP = {
  success: <BiCheckCircle />,
  error: <LuCircleX />,
};

function Tooltip({ message, type = "success" }) {
  const { isMobile } = useIsMobile();

  const classNames = clsx(
    styles.tooltip,
    styles[`tooltip-${type}`],
    isMobile && styles["tooltip-animation"],
  );

  return (
    <div className={classNames}>
      {ICON_MAP[type]}
      <span>{message ?? ""}</span>
    </div>
  );
}

export default Tooltip;
