import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const item = style({
  display: 'flex',
  alignItems: 'center',
  gap: vars.spacing.md,
  padding: vars.spacing.md,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
});

export const info = style({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing.xs,
});

export const name = style({
  fontSize: vars.fontSize.md,
  fontWeight: 600,
  color: vars.color.text,
});

export const price = style({
  fontSize: vars.fontSize.sm,
  color: vars.color.textMuted,
});

export const quantityInput = style({
  width: '64px',
  padding: vars.spacing.sm,
  fontSize: vars.fontSize.md,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.sm,
  textAlign: 'center',
  color: vars.color.text,
});

export const lineTotal = style({
  fontSize: vars.fontSize.md,
  fontWeight: 700,
  color: vars.color.text,
  minWidth: '100px',
  textAlign: 'right',
});
