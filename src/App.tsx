import { useEffect, useMemo, useState } from "react";
import "./App.css";
import { QRList } from "./components/QRList/QRList";
import { SheetPreview } from "./components/QRList/SheetPreview";
import type { QRItem } from "./components/QRList/types";

export const labelMaxLength = 10;

function App() {
  const [items, setItems] = useState<QRItem[]>([]);
  const [copiesPerQR, setCopiesPerQR] = useState(5);

  const maxCopies = Math.floor(35 / (items.length || 1));

  useEffect(() => {
    if (copiesPerQR > maxCopies) {
      setCopiesPerQR(maxCopies);
    }
  }, [items.length, copiesPerQR, maxCopies]);

  const sheetItems: QRItem[] = useMemo(() => {
    return copiesPerQR < 1
      ? []
      : items.flatMap((item) =>
          Array.from({ length: copiesPerQR }, () => item),
        );
  }, [items, copiesPerQR]);

  return (
    <>
      <QRList
        items={items}
        setItems={setItems}
        copiesPerQR={copiesPerQR}
        setCopiesPerQR={setCopiesPerQR}
        maxCopies={maxCopies}
      />
      {items.length > 0 && <SheetPreview items={sheetItems} />}
    </>
  );
}

export default App;
