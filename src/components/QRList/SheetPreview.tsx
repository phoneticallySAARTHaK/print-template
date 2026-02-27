import { useState, type FC } from "react";
import type { QRItem, SheetConfig } from "./types";

type SheetPreviewProps = {
  items: QRItem[];
  onDownload: () => void;
  sheetConfig: SheetConfig;
};

export const SheetPreview: FC<SheetPreviewProps> = ({
  items,
  onDownload,
  sheetConfig,
}) => {
  const {
    widthMM: A4_WIDTH_MM,
    heightMM: A4_HEIGHT_MM,
    cellSizeMM: CELL_SIZE_MM,
    columns: COLUMNS,
    rows: ROWS,
  } = sheetConfig;

  const [isLoading, setIsLoading] = useState(false);

  return (
    <>
      <div className="flex items-center gap-4">
        <div>
          <h3 className="text-lg font-medium">Preview</h3>
          <p className="text-sm text-gray-500">(Not to scale)</p>
        </div>
        <button
          type="button"
          className="ml-auto rounded bg-blue-600 px-2 py-1 text-sm text-white hover:bg-blue-700 disabled:opacity-60"
          onClick={() => {
            setIsLoading(true);
            setTimeout(() => {
              onDownload();
              setIsLoading(false);
            }, 0);
          }}
          disabled={isLoading}
        >
          {isLoading ? "Generating..." : "Download"}
        </button>
      </div>
      <div
        className="mx-auto grid w-full overflow-hidden border border-black bg-white"
        style={{
          aspectRatio: `${A4_WIDTH_MM}/${A4_HEIGHT_MM}`,
          gridTemplateColumns: `repeat(${COLUMNS}, calc(${CELL_SIZE_MM}/${A4_WIDTH_MM} * 100%))`,
          gridTemplateRows: `repeat(${ROWS}, calc(${CELL_SIZE_MM}/${A4_HEIGHT_MM} * 100%))`,
          alignContent: "space-evenly",
          justifyContent: "space-evenly",
        }}
      >
        {items.map((item, i) => (
          <div
            key={i}
            className={
              "relative z-1 flex aspect-square items-center justify-center border border-black bg-white" +
              // Before styles to simulate padding, in case the text in the row above overflows
              " before:absolute before:-top-[3px] before:h-[2px] before:w-full before:bg-white"
            }
          >
            {item ? (
              <>
                <img
                  src={item.src}
                  alt={item.label}
                  className="h-full w-full object-contain"
                />
                <span
                  className="absolute top-[calc(100%+4px)] left-1/2 max-w-full -translate-x-1/2 text-[0.5rem] leading-tight text-gray-600 sm:text-[0.625rem] md:text-xs"
                  style={{ overflowWrap: "anywhere" }}
                >
                  {item.label}
                </span>
              </>
            ) : null}
          </div>
        ))}
      </div>
    </>
  );
};
