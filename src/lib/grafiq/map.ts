import {
  type Component,
  explicitH,
} from "@grafiq/core";

export const mapComponent: Component = {
  measure(node, ctx, availW) {
    return {
      w: availW,
      h: explicitH(node) ?? 220,
    };
  },

  draw(node, box, ctx) {
    const { pen } = ctx; // Property 'theme' does not exist on type 'CompContext'.
    const { x, y, w, h } = box;
    const theme = pen.theme;

    // Background
    pen.rect(x, y, w, h, {
      fill: theme.fill,
      stroke: theme.inkLight,
      strokeWidth: 1,
    });

    pen.save();
    pen.clipRect(x, y, w, h);
    
    // City blocks
    const blocks = [
      [0.04, 0.08, 0.23, 0.24],
      [0.38, 0.05, 0.19, 0.25],
      [0.70, 0.08, 0.23, 0.24],
      [0.04, 0.68, 0.23, 0.24],
      [0.38, 0.70, 0.19, 0.23],
      [0.70, 0.68, 0.23, 0.24],
    ];

    for (const [bx, by, bw, bh] of blocks) {
      pen.rect(
        x + w * bx,
        y + h * by,
        w * bw,
        h * bh,
        {
          fill: theme.paper,
          stroke: theme.inkLight,
          strokeWidth: 0.7,
        }
      );
    }

    // Main streets
    const roads = [
      [0.00, 0.45, 1.00, 0.55],
      [0.00, 0.60, 1.00, 0.35],
      [0.32, 0.00, 0.40, 1.00],
      [0.62, 0.00, 0.72, 1.00],
    ];

    for (const [x1, y1, x2, y2] of roads) {
      pen.line(
        x + w * x1,
        y + h * y1,
        x + w * x2,
        y + h * y2,
        {
          stroke: theme.inkLight,
          strokeWidth: Math.max(5, w * 0.025),
        }
      );
    }

    // Location marker
    const mx = x + w * 0.50;
    const my = y + h * 0.48;
    const size = Math.min(w, h) * 0.12;

    pen.circle(mx, my, size * 1.8, {
      fill: theme.accentFill,
      stroke: theme.accent,
      strokeWidth: 1,
    });

    pen.circle(mx, my, size, {
      fill: theme.accent,
      stroke: theme.accent,
      strokeWidth: 1,
    });

    pen.circle(mx, my, size * 0.30, {
      fill: theme.paper,
      stroke: theme.paper,
    });

    pen.restore();
  },
};
