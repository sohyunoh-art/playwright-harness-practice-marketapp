import { createGlobalTheme } from '@vanilla-extract/css';

export const vars = createGlobalTheme(':root', {
  color: {
    primary: '#2563EB',
    primaryHover: '#1D4ED8',
    danger: '#DC2626',
    text: '#111827',
    textMuted: '#6B7280',
    border: '#E5E7EB',
    background: '#FFFFFF',
    surface: '#F9FAFB',
  },
  spacing: {
    xs: '4px',
    sm: '8px',
    md: '16px',
    lg: '24px',
    xl: '40px',
  },
  fontSize: {
    sm: '14px',
    md: '16px',
    lg: '20px',
    xl: '24px',
    xxl: '32px',
  },
  radius: {
    sm: '4px',
    md: '8px',
    lg: '16px',
  },
  shadow: {
    card: '0 1px 3px rgba(0,0,0,0.1)',
  },
});
