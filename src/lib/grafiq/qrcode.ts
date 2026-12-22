
import { type Component, explicitH } from "@grafiq/core";

export const qrcodeComponent: Component = {
  measure(node, ctx, availW) {
    const size = Math.min(availW, 200);
    return {
      w: size,
      h: explicitH(node) ?? size,
    };
  },

  draw(node, box, ctx) {
    const { pen } = ctx;
    const theme = pen.theme;

    const size = Math.min(box.w, box.h);
    const x = box.x + (box.w - size) / 2;
    const y = box.y + (box.h - size) / 2;

    const modules = 25;
    const cell = size / modules;

    // White QR background
    pen.rect(x, y, size, size, {
      fill: theme.paper,
      stroke: theme.inkLight,
      strokeWidth: 1,
    });

    // Deterministic decorative pattern
    const matrix = Array.from({ length: modules }, (_, row) =>
      Array.from({ length: modules }, (_, col) => {
        const seed = (row * 17 + col * 31 + row * col * 7) % 11;
        return seed < 5;
      })
    );

    // Finder patterns
    const drawFinder = (row: number, col: number) => {
      const px = x + col * cell;
      const py = y + row * cell;
      const finderSize = 7 * cell;

      pen.rect(px, py, finderSize, finderSize, {
        fill: theme.ink,
        stroke: theme.ink,
      });

      pen.rect(
        px + cell,
        py + cell,
        5 * cell,
        5 * cell,
        { fill: theme.paper, stroke: theme.paper }
      );

      pen.rect(
        px + 2 * cell,
        py + 2 * cell,
        3 * cell,
        3 * cell,
        { fill: theme.ink, stroke: theme.ink }
      );
    };

    // Draw data modules, excluding finder pattern areas
    for (let row = 0; row < modules; row++) {
      for (let col = 0; col < modules; col++) {
        const inFinder =
          (row < 8 && col < 8) ||
          (row < 8 && col >= modules - 8) ||
          (row >= modules - 8 && col < 8);

        if (inFinder || !matrix[row][col]) continue;

        pen.rect(
          x + col * cell,
          y + row * cell,
          cell,
          cell,
          {
            fill: theme.ink,
            stroke: theme.ink,
            strokeWidth: 0,
          }
        );
      }
    }

    drawFinder(0, 0);
    drawFinder(0, modules - 7);
    drawFinder(modules - 7, 0);
  },
};
