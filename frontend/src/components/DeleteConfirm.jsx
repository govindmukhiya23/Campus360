import React from "react";
import CustomButton from "./CustomButton";

const DeleteConfirm = ({ isOpen, onClose, onConfirm, message }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-[#1f1b16]/40 backdrop-blur-[1px] flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="bg-card border border-[rgba(31,27,22,0.1)] rounded-xl p-6 max-w-sm w-full shadow-[0_8px_24px_rgba(31,27,22,0.12)] animate-enter"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg font-medium text-ink mb-2">Confirm deletion</h3>

        <p className="text-sm text-ink-secondary mb-6 leading-relaxed">
          {message ||
            "Are you sure you want to delete this item? This action cannot be undone."}
        </p>

        <div className="flex justify-end gap-2">
          <CustomButton onClick={onClose} variant="secondary">
            Cancel
          </CustomButton>
          <CustomButton onClick={onConfirm} variant="danger">
            Delete
          </CustomButton>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirm;
