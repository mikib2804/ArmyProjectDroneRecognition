// import { Button } from "@mui/joy";
import { useSnackbar } from "notistack";
import { useMemo } from "react";
export function useNotification() {
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();
  const notification = useMemo(
    () =>
      (
        message: string,
        options: {
          variant:
            | "default"
            | "error"
            | "success"
            | "warning"
            | "info"
            | undefined;
          actionFunc?: () => void;
          actionText?: string;
        }
      ) => {
        message = `[${
          options?.variant && options.variant.toUpperCase()
        }] ${message}`;
        return enqueueSnackbar(message, {
          ...options,
          action: (key) => (
            <button
              onClick={() => {
                options.actionFunc && options.actionFunc();
                closeSnackbar(key);
              }}
              color="neutral"
              style={{
                color: "black",
                backgroundColor: "white",
                fontSize: "90%",
                fontFamily: "Inter",
                fontWeight: 500,
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              {options.actionText ?? "GOT IT"}
            </button>
          ),
        });
      },
    [enqueueSnackbar, closeSnackbar]
  );
  return notification;
}
