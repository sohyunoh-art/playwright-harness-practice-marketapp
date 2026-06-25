import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const card = style({
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing.sm,
  padding: vars.spacing.md,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  backgroundColor: vars.color.background,
  boxShadow: vars.shadow.card,
});

export const thumb = style({
  width: '100%',
  aspectRatio: '1 / 1',
  backgroundColor: vars.color.surface,
  borderRadius: vars.radius.sm,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: vars.color.textMuted,
  fontSize: vars.fontSize.sm,
  overflow: 'hidden',
});

export const name = style({
  fontSize: vars.fontSize.md,
  fontWeight: 600,
  color: vars.color.text,
});

export const category = style({
  fontSize: vars.fontSize.sm,
  color: vars.color.textMuted,
});

export const price = style({
  fontSize: vars.fontSize.lg,
  fontWeight: 700,
  color: vars.color.primary,
});

export const link = style({
  color: vars.color.text,
});
