import { useState, type FC } from "react";
import { labelMaxLength } from "../../App";
import { Modal } from "../Modal/Modal";
import { QRPreview } from "./QRPreview";

type AddQrModalProps = {
  open: boolean;
  onClose: () => void;
  onAdd: (file: File, label: string) => void;
};

export const AddQrModal: FC<AddQrModalProps> = ({ open, onClose, onAdd }) => {
  const [file, setFile] = useState<File | null>(null);
  const [label, setLabel] = useState("");
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);

  const reset = () => {
    if (previewSrc) URL.revokeObjectURL(previewSrc);
    setPreviewSrc(null);
    setFile(null);
    setLabel("");
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal open={open} onClose={handleClose} aria-label="Add QR" unmountOnClose>
      <form
        method="dialog"
        className="flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (!file || !label.trim()) {
            return;
          }
          onAdd(file, label.trim().slice(0, labelMaxLength));
          reset();
          onClose();
        }}
      >
        <h2 className="text-lg font-semibold">
          Add QR{" "}
          <p className="text-sm font-normal text-gray-500">
            (This Should be prefilled)
          </p>
        </h2>

        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium">Name</span>
          <input
            type="text"
            required
            maxLength={labelMaxLength}
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className="rounded border px-3 py-2"
            placeholder="Enter label"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="text-sm font-medium">QR Image</span>
          <input
            type="file"
            required={!file}
            accept="image/png, image/jpeg"
            onChange={(e) => {
              const selected = e.target.files?.[0];
              if (selected) {
                if (previewSrc) URL.revokeObjectURL(previewSrc);
                setFile(selected);
                setPreviewSrc(URL.createObjectURL(selected));
              }
            }}
            className="text-sm"
          />
        </label>

        {file && previewSrc && (
          <QRPreview src={previewSrc} label={label} disableRemove />
        )}

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={handleClose}
            className="rounded border px-4 py-2 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            Add
          </button>
        </div>
      </form>
    </Modal>
  );
};
