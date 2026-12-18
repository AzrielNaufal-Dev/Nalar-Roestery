import { X } from "lucide-react";

type DrawerProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function Drawer({ isOpen, onClose }: DrawerProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
      <aside className="w-80 max-w-full bg-white p-4 shadow-xl">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Keranjang</h2>
          <button type="button" onClick={onClose} className="cursor-pointer"><X/></button>
        </div>
        {/* Isi item keranjang nanti di sini */}
      </aside>
    </div>
  );
}