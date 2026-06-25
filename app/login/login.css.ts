import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const container = style({
  maxWidth: '400px',
  margin: '0 auto',
  padding: vars.spacing.xl,
});

export const title = style({
  fontSize: vars.fontSize.xl,
  fontWeight: 700,
  marginBottom: vars.spacing.lg,
});

export const form = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing.md,
});

export const label = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing.xs,
  fontSize: vars.fontSize.sm,
  color: vars.color.textMuted,
});

export const input = style({
  padding: vars.spacing.sm,
  fontSize: vars.fontSize.md,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  color: vars.color.text,
});

export const error = style({
  color: vars.color.danger,
  fontSize: vars.fontSize.sm,
});
