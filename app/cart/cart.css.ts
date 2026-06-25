import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const container = style({
  maxWidth: '720px',
  margin: '0 auto',
  padding: vars.spacing.lg,
});

export const title = style({
  fontSize: vars.fontSize.xl,
  fontWeight: 700,
  marginBottom: vars.spacing.lg,
});

export const list = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing.md,
  marginBottom: vars.spacing.lg,
});

export const footer = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  paddingTop: vars.spacing.md,
  borderTop: `1px solid ${vars.color.border}`,
});

export const total = style({
  fontSize: vars.fontSize.xl,
  fontWeight: 700,
  color: vars.color.text,
});

export const empty = style({
  padding: vars.spacing.xl,
  textAlign: 'center',
  color: vars.color.textMuted,
  fontSize: vars.fontSize.md,
});
