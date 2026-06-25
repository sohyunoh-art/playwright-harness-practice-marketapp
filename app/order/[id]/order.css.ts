import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const container = style({
  maxWidth: '480px',
  margin: '0 auto',
  padding: vars.spacing.xl,
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing.md,
  alignItems: 'center',
  textAlign: 'center',
});

export const message = style({
  fontSize: vars.fontSize.xl,
  fontWeight: 700,
  color: vars.color.primary,
});

export const row = style({
  display: 'flex',
  justifyContent: 'space-between',
  width: '100%',
  padding: `${vars.spacing.sm} 0`,
  borderBottom: `1px solid ${vars.color.border}`,
  fontSize: vars.fontSize.md,
  color: vars.color.text,
});

export const muted = style({
  color: vars.color.textMuted,
});

export const total = style({
  fontWeight: 700,
});
