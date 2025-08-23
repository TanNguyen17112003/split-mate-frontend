'use client';

import { SnackbarProvider } from 'notistack';

const CustomSnackbarProvider = ({ children }: { children: React.ReactNode }) => {
  return <SnackbarProvider>{children}</SnackbarProvider>;
};

export default CustomSnackbarProvider;
