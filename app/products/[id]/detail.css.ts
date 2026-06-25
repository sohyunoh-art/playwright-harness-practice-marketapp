import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const container = style({
  maxWidth: '720px',
  margin: '0 auto',
  padding: vars.spacing.lg,
  display: 'flex',
  flexDirection: 'column',
  gap: vars.spacing.md,
});

export const thumb = style({
  width: '100%',
  aspectRatio: '16 / 9',
  backgroundColor: vars.color.surface,
  borderRadius: vars.radius.md,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: vars.color.textMuted,
});

export const name = style({
  fontSize: vars.fontSize.xxl,
  fontWeight: 700,
  color: vars.color.text,
});

export const price = style({
  fontSize: vars.fontSize.xl,
  fontWeight: 700,
  color: vars.color.primary,
});

export const stock = style({
  fontSize: vars.fontSize.md,
  color: vars.color.textMuted,
});

export const description = style({
  fontSize: vars.fontSize.md,
  color: vars.color.text,
  lineHeight: 1.7,
});

export const notFound = style({
  padding: vars.spacing.xl,
  textAlign: 'center',
  color: vars.color.textMuted,
});
