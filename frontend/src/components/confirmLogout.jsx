import React from 'react';

const ConfirmLogout = ({ onConfirm, onCancel, loading }) => {
  return (
    <div className="bg-white rounded-lg">
      <h2 className="text-xl font-semibold text-center mb-4 text-[#111827]">Confirm Logout</h2>
      <p className="text-[#6B7280] mb-6 text-center">Are you sure you want to log out ?</p>
      <div className="flex justify-center gap-4">
        <button
          onClick={onConfirm}
          className="px-5 py-2.5 rounded-lg bg-[#2563EB] text-white font-medium hover:bg-[#1D4ED8] cursor-pointer transition"
          disabled={loading}
        >
          {loading ? 'Logging out...' : 'Logout'}
        </button>
        <button
          onClick={onCancel}
          className="px-5 py-2.5 rounded-lg border border-[#E5E7EB] text-[#6B7280] hover:bg-[#F3F4F6] cursor-pointer font-medium transition"
          disabled={loading}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default ConfirmLogout;
