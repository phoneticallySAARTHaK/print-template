import type { Dispatch, FC, SetStateAction } from "react";
import { memo, useState } from "react";
import { AddQrModal } from "./AddQrModal";
import { QRPreview } from "./QRPreview";
import type { QRItem } from "./types";

type QRListProps = {
  items: QRItem[];
  setItems: Dispatch<SetStateAction<QRItem[]>>;
  copiesPerQR: number;
  setCopiesPerQR: Dispatch<SetStateAction<number>>;
  maxCopies: number;
};

export const QRList: FC<QRListProps> = memo(
  ({ items, setItems, copiesPerQR, setCopiesPerQR, maxCopies }) => {
    const [modalOpen, setModalOpen] = useState(false);

    return (
      <div className="flex flex-col gap-4">
        <button
          onClick={() => setModalOpen(true)}
          className="ml-auto rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Add QR
        </button>

        <div className="mt-4">
          {items.length === 0 ? (
            <p className="text-center text-gray-500">Select QRs to print</p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {items.map((item, index) => (
                <QRPreview
                  key={index}
                  src={item.src}
                  label={item.label}
                  onRemove={() => {
                    URL.revokeObjectURL(item.src);
                    setItems((prev) => prev.filter((_, i) => i !== index));
                  }}
                />
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <label className="flex flex-col gap-1">
            <span className="text-sm font-medium">
              Copies per QR{" "}
              <span className="text-xs text-gray-500">(Max: {maxCopies})</span>
            </span>
            <input
              type="number"
              min={1}
              max={maxCopies}
              value={copiesPerQR || ""}
              onChange={(e) => {
                const val = e.target.valueAsNumber || 0;
                if (val <= maxCopies) {
                  setCopiesPerQR(Math.floor(val));
                }
              }}
              className="w-32 rounded border px-3 py-2"
            />
          </label>
        )}

        <AddQrModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onAdd={(file, label) => {
            setItems((prev) => [
              ...prev,
              { file, label, src: URL.createObjectURL(file) },
            ]);
          }}
        />
      </div>
    );
  },
);
