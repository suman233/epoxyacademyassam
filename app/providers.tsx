'use client';

import { Alert, CssBaseline, Snackbar, ThemeProvider } from '@mui/material';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactNode, useEffect, useState } from 'react';
import { academyTheme } from '@/mui-theme/theme';
import { appEvents, EVENTS, ToastPayload } from '@/services/eventEmitter';
import { LoaderOverlay } from '@/ui/LoaderOverlay';
import { ScrollToTopButton } from '@/ui/ScrollToTopButton';

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            refetchOnWindowFocus: false,
          },
        },
      }),
  );

  const [toast, setToast] = useState<ToastPayload & { open: boolean }>({
    open: false,
    severity: 'info',
    message: '',
  });

  useEffect(() => {
    return appEvents.on<ToastPayload>(EVENTS.TOAST, (payload) => {
      setToast({ ...payload, open: true });
    });
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={academyTheme}>
        <CssBaseline />
        <LoaderOverlay />
        {children}
        <ScrollToTopButton />
        <Snackbar
          open={toast.open}
          autoHideDuration={5000}
          onClose={() => setToast((prev) => ({ ...prev, open: false }))}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert
            severity={toast.severity}
            variant="filled"
            onClose={() => setToast((prev) => ({ ...prev, open: false }))}
          >
            {toast.message}
          </Alert>
        </Snackbar>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
