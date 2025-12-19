'use client';
import { createTheme } from '@mui/material/styles';
import { Inter } from 'next/font/google';

const inter = Inter({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
});

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#64ffda', // Teal
    },
    secondary: {
      main: '#ccd6f6', // Light Slate
    },
    background: {
      default: '#0a192f', // Navy
      paper: '#112240', // Light Navy
    },
    text: {
      primary: '#ccd6f6',
      secondary: '#8892b0',
    },
  },
  typography: {
    fontFamily: inter.style.fontFamily,
    h1: {
      fontWeight: 700,
      color: '#ccd6f6',
    },
    h2: {
      fontWeight: 700,
      color: '#ccd6f6',
    },
    h3: {
      fontWeight: 600,
      color: '#e6f1ff',
    },
    body1: {
      color: '#8892b0',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: '4px',
        },
        outlined: {
          borderWidth: '1px',
          '&:hover': {
            borderWidth: '1px',
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'rgba(10, 25, 47, 0.85)',
          backdropFilter: 'blur(10px)',
          boxShadow: 'none',
        },
      },
    },
  },
});

export default theme;
