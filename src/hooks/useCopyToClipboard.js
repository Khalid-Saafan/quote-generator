import { useCallback, useReducer } from "react";
import { RESET_COPIED_TO_CLIPBOARD } from "../utils/constants";

const initialState = {
  copiedText: null,
  isCopied: false,
  error: "",
};

function reducer(state, action) {
  switch (action.type) {
    case "clipboard/copied":
      return {
        ...state,
        isCopied: true,
        copiedText: action.payload,
      };
    case "clipboard/resetLoad":
      return { ...state, isCopied: false };
    case "clipboard/error":
      return {
        ...state,
        error: action.payload,
        copiedText: initialState.copiedText,
      };
    default:
      return initialState;
  }
}

export function useCopyToClipboard() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const copy = useCallback(async (text) => {
    if (!navigator?.clipboard) {
      console.warn("Clipboard is not supported!");
      return false;
    }

    try {
      await navigator.clipboard.writeText(text);
      dispatch({
        type: "clipboard/copied",
        payload: text,
      });

      // reset the isCopied to false after 5sec.
      setTimeout(() => {
        dispatch({ type: "clipboard/resetLoad" });
      }, RESET_COPIED_TO_CLIPBOARD);

      return true;
    } catch (error) {
      console.warn("Copy Failed: ", error);
      dispatch({ type: "clipboard/error", payload: error });

      return false;
    }
  }, []);

  return { copy, state };
}
