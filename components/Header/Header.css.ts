import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const header = style({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: `${vars.spacing.md} ${vars.spacing.lg}`,
  borderBottom: `1px solid ${vars.color.border}`,
  backgroundColor: vars.color.background,
});

export const logo = style({
  fontSize: vars.fontSize.lg,
  fontWeight: 700,
  color: vars.color.text,
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  padding: 0,
});

export const cartButton = style({
  position: 'relative',
  display: 'inline-flex',
  alignItems: 'center',
  gap: vars.spacing.xs,
  background: 'none',
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  padding: `${vars.spacing.sm} ${vars.spacing.md}`,
  cursor: 'pointer',
  color: vars.color.text,
  fontSize: vars.fontSize.md,
});

export const badge = style({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  minWidth: '20px',
  height: '20px',
  padding: `0 ${vars.spacing.xs}`,
  borderRadius: vars.radius.lg,
  backgroundColor: vars.color.primary,
  color: vars.color.background,
  fontSize: vars.fontSize.sm,
  fontWeight: 700,
});
