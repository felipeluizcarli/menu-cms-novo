
import type { ReactNode } from "react";
import { Toast } from "@base-ui/react/toast";
import { X } from "lucide-react";

interface ToastProviderProps {
  children: ReactNode;
}

function ToastList() {
  const { toasts } = Toast.useToastManager();

  return (
    <Toast.Portal>
      <Toast.Viewport className="fixed right-4 top-4 z-50 flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2">
        {toasts.map((toast) => (
          <Toast.Root
            key={toast.id}
            toast={toast}
            className="rounded-xl border bg-background p-4 shadow-lg data-[limited]:hidden"
          >
            <Toast.Content className="flex items-center justify-between gap-3">
              <Toast.Title className="text-sm font-medium" />

              <Toast.Close
                aria-label="Fechar notificação"
                className="text-muted-foreground"
              >
                <X className="h-4 w-4" />
              </Toast.Close>
            </Toast.Content>
          </Toast.Root>
        ))}
      </Toast.Viewport>
    </Toast.Portal>
  );
}

export function ToastProvider({ children }: ToastProviderProps) {
  return (
    <Toast.Provider>
      {children}
      <ToastList />
    </Toast.Provider>
  );
}
