
import { useEffect } from "react";

const useDisableInspect = (): void => {
  useEffect(() => {
    // Disable right-click
   // Allow right-click
    const enableContextMenu = (e: MouseEvent) => {
      e.stopPropagation();
    };

    // Allow F12 and browser inspection shortcuts
    const enableInspect = (e: KeyboardEvent) => {
      e.stopPropagation();
    };

    document.addEventListener("contextmenu", enableContextMenu, true);
    document.addEventListener("keydown", enableInspect, true);

    return () => {
      document.removeEventListener("contextmenu", enableContextMenu, true);
      document.removeEventListener("keydown", enableInspect, true);
    };
  }, []);
};

export default useDisableInspect;
