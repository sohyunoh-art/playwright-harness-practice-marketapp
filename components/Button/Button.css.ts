import { style, styleVariants } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const base = style({
  border: 'none',
  borderRadius: vars.radius.md,
  cursor: 'pointer',
  fontWeight: 600,
  transition: 'background-color 0.15s ease',
  selectors: {
    '&:disabled': {
      opacity: 0.5,
      cursor: 'not-allowed',
    },
  },
});

export const variant = styleVariants({
  primary: {
    backgroundColor: vars.color.primary,
    color: vars.color.background,
    selectors: {
      '&:hover:not(:disabled)': {
        backgroundColor: vars.color.primaryHover,
      },
    },
  },
  secondary: {
    backgroundColor: vars.color.surface,
    color: vars.color.text,
    border: `1px solid ${vars.color.border}`,
    selectors: {
      '&:hover:not(:disabled)': {
        backgroundColor: vars.color.border,
      },
    },
  },
  danger: {
    backgroundColor: vars.color.danger,
    color: vars.color.background,
    selectors: {
      '&:hover:not(:disabled)': {
        opacity: 0.85,
      },
    },
  },
});

export const size = styleVariants({
  sm: {
    fontSize: vars.fontSize.sm,
    padding: `${vars.spacing.xs} ${vars.spacing.sm}`,
  },
  md: {
    fontSize: vars.fontSize.md,
    padding: `${vars.spacing.sm} ${vars.spacing.md}`,
  },
  lg: {
    fontSize: vars.fontSize.lg,
    padding: `${vars.spacing.md} ${vars.spacing.lg}`,
  },
});
