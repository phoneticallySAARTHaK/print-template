import type jsPDF from "jspdf";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "./App.css";
import { QRList } from "./components/QRList/QRList";
import { SheetPreview } from "./components/QRList/SheetPreview";
import type { QRItem, SheetConfig } from "./components/QRList/types";

export const labelMaxLength = 20;

const sheetConfig = {
  widthMM: 210,
  heightMM: 297,
  cellSizeMM: 25,
  columns: 5,
  rows: 7,
} as const satisfies SheetConfig;

function App() {
  const [items, setItems] = useState<QRItem[]>([]);
  const [copiesPerQR, setCopiesPerQR] = useState(5);
  const pdfRef = useRef<jsPDF>(null);

  useEffect(() => {
    import("jspdf").then((module) => {
      pdfRef.current = new module.jsPDF({
        orientation: "p",
        unit: "mm",
        format: "a4",
      });
    });
  }, []);

  const maxCopies = Math.floor(35 / (items.length || 1));

  useEffect(() => {
    if (copiesPerQR > maxCopies) {
      setCopiesPerQR(maxCopies);
    }
  }, [items.length, copiesPerQR, maxCopies]);

  const sheetItems: QRItem[] = useMemo(() => {
    return copiesPerQR < 1
      ? []
      : items.flatMap((item) => Array(copiesPerQR).fill(item));
  }, [items, copiesPerQR]);

  const pdfDownload = useCallback((sheetItems: QRItem[]) => {
    const pdf = pdfRef.current;
    if (!pdf) return;

    pdf.deletePage(1);
    pdf.addPage();

    pdf.setFontSize(10);

    const gapX =
      (sheetConfig.widthMM - sheetConfig.columns * sheetConfig.cellSizeMM) /
      (sheetConfig.columns + 1);

    const gapY =
      (sheetConfig.heightMM - sheetConfig.rows * sheetConfig.cellSizeMM) /
      (sheetConfig.rows + 1);

    for (let i = 0; i < sheetItems.length; i++) {
      const item = sheetItems[i];
      const col = (i % sheetConfig.columns) + 1;
      const row = Math.floor(i / sheetConfig.columns) + 1;

      const left = gapX * col + sheetConfig.cellSizeMM * (col - 1);
      const top = gapY * row + sheetConfig.cellSizeMM * (row - 1);

      // Draw border
      pdf.rect(left, top, sheetConfig.cellSizeMM, sheetConfig.cellSizeMM, "S");

      // Center aligned label, 5mm below the box (-1mm due to stroke width)
      const bottomOffset = 5 - 1;
      pdf.text(
        item.label,
        left + sheetConfig.cellSizeMM / 2,
        top + sheetConfig.cellSizeMM + bottomOffset,
        {
          maxWidth: sheetConfig.cellSizeMM,
          align: "center",
        },
      );

      pdf.addImage(
        item.src,
        "JPEG",
        left,
        top,
        sheetConfig.cellSizeMM,
        sheetConfig.cellSizeMM,
        item.label,
      );
    }

    pdf.save("sheet.pdf");
  }, []);

  return (
    <>
      <QRList
        items={items}
        setItems={setItems}
        copiesPerQR={copiesPerQR}
        setCopiesPerQR={setCopiesPerQR}
        maxCopies={maxCopies}
      />
      {items.length > 0 && (
        <SheetPreview
          items={sheetItems}
          onDownload={() => pdfDownload(sheetItems)}
          sheetConfig={sheetConfig}
        />
      )}
    </>
  );
}

export default App;
