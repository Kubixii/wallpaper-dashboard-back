import {
  DESKTOP_INSTANCES,
  setCellSizeMultiplier,
  setDesktopInstancesAmount,
} from "../../config/runtime-vars";

import { defineEndpoint } from "../../config/endpoints";
import fs from "fs";
import { generateUUID } from "../../utils/generateUUID";
import { readJSONFile } from "../../utils/read-file";

export const MAX_DESKTOP_WIDTH = 1920;

export const MAX_DESKTOP_HEIGHT = 1030;

export const ICON_GRID_GAP = 8;

export const GRID_PADDING = 16;

export const CELL_BASE_WIDTH = 12;

export const CELL_BASE_HEIGHT = 10;

defineEndpoint({
  type: "default",
  path: "/init-desktop-config",
  method: "post",
  callback: async (req, res) => {
    try {
      const { cellSize, desktopInstances } = req.body;

      setDesktopInstancesAmount(desktopInstances);

      setCellSizeMultiplier(cellSize);

      const iconsPerDesktop = calculateCellCount(
        MAX_DESKTOP_WIDTH,
        MAX_DESKTOP_HEIGHT,
        GRID_PADDING,
        ICON_GRID_GAP,
        CELL_BASE_WIDTH,
        CELL_BASE_HEIGHT,
        cellSize
      );

      console.log("ICONS PER DESKTOP", iconsPerDesktop);

      const configTemplate = await readJSONFile(
        "./DASHBOARD_CONFIG/dashboard-config.template.json"
      );

      const initDesktopConfig = {
        ...configTemplate,
        desktopInstancesAmount: DESKTOP_INSTANCES,
        cellBaseWidth: CELL_BASE_WIDTH,
        cellBaseHeight: CELL_BASE_HEIGHT,
        cellSizeMultiplier: cellSize,
      };

      initDesktopConfig.desktopIcons = new Array(
        DESKTOP_INSTANCES * iconsPerDesktop
      )
        .fill({})
        .map((_, i) => ({
          id: generateUUID(),
          index: i,
          data: {
            type: "empty",
          },
        }));

      await fs.writeFile(
        "./DASHBOARD_CONFIG/dashboard-config.json",
        JSON.stringify(initDesktopConfig),
        () => {
          res.send(
            JSON.stringify({
              code: 200,
              message: "Config initialized successfully",
              data: { generated: initDesktopConfig },
            })
          );
        }
      );
    } catch (err) {
      console.log(err);

      res.send(JSON.stringify({ code: 500, message: err.code }));
    }
  },
});

function calculateCellCount(
  containerWidth: number,
  containerHeight: number,
  internalMargin: number,
  cellSpacing: number,
  baseCellWidth: number,
  baseCellHeight: number,
  cellScaleFactor: number
): number {
  const effectiveWidth = containerWidth - 2.5 * internalMargin;
  const effectiveHeight = containerHeight - 2.5 * internalMargin;

  const actualCellWidth = baseCellWidth * cellScaleFactor;
  const actualCellHeight = baseCellHeight * cellScaleFactor;

  if (
    actualCellWidth + cellSpacing <= 0 ||
    actualCellHeight + cellSpacing <= 0
  ) {
    return 0;
  }

  const maxCellsPerRow = Math.floor(
    (effectiveWidth + cellSpacing) / (actualCellWidth + cellSpacing)
  );

  const maxCellsPerColumn = Math.floor(
    (effectiveHeight + cellSpacing) / (actualCellHeight + cellSpacing)
  );

  console.log("CELLS PER ROW", maxCellsPerRow);
  console.log("ROWS", maxCellsPerColumn);

  return Math.max(0, maxCellsPerRow) * Math.max(0, maxCellsPerColumn);
}
