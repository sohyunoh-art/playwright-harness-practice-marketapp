import { style } from '@vanilla-extract/css';
import { vars } from '@/styles/theme.css';

export const container = style({
  maxWidth: '960px',
  margin: '0 auto',
  padding: vars.spacing.lg,
});

export const controls = style({
  display: 'flex',
  gap: vars.spacing.md,
  marginBottom: vars.spacing.lg,
  flexWrap: 'wrap',
});

export const input = style({
  flex: 1,
  minWidth: '200px',
  padding: vars.spacing.sm,
  fontSize: vars.fontSize.md,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  color: vars.color.text,
});

export const select = style({
  padding: vars.spacing.sm,
  fontSize: vars.fontSize.md,
  border: `1px solid ${vars.color.border}`,
  borderRadius: vars.radius.md,
  color: vars.color.text,
  backgroundColor: vars.color.background,
});

export const grid = style({
  display: 'grid',
  gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
  gap: vars.spacing.md,
});

export const empty = style({
  color: vars.color.textMuted,
  padding: vars.spacing.lg,
  textAlign: 'center',
});
