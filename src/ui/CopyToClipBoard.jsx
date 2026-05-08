import Tag from "./Tag";
import { useCopyToClipboard } from "../hooks/useCopyToClipboard";
import { MdOutlineCopyAll } from "react-icons/md";
import Tooltip from "./Tooltip";

function CopyToClipBoard({ quote }) {
  const { copy, state } = useCopyToClipboard();
  const { isCopied } = state;

  return (
    <>
      {isCopied && <Tooltip message="Copied to clipboard!" type="success" />}

      <Tag onClick={() => copy(quote.quote)} label="copy">
        <MdOutlineCopyAll />
      </Tag>
    </>
  );
}

export default CopyToClipBoard;
