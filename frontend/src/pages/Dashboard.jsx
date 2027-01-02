import React, { useState, useEffect } from 'react';
import { AddTask, Modal, Sidebar, SideProfile, Tasklist } from '../components';
import { checkAuth } from '../services/authCheck';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleAddTask = () => {
    setIsModalOpen(false);
  };



  useEffect(() => {

    checkAuth(navigate)

  }, [navigate]);

  return (
    <div className="flex min-h-[100dvh] bg-[#F3F4F6]">

      <Sidebar />

      <div className="flex-1 min-w-0 px-4 pt-16 md:p-8">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-semibold text-[#111827]">My Tasks</h1>
          <button
            className="bg-[#2563EB] text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-[#1D4ED8] cursor-pointer transition"
            onClick={() => setIsModalOpen(true)}
          >
            + Add Task
          </button>
        </header>

        <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
          <AddTask onSubmit={handleAddTask} onClose={() => setIsModalOpen(false)} />
        </Modal>

        <Tasklist />
      </div>
    </div>
  );
};

export default Dashboard;
