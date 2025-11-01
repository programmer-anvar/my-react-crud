import React, { useEffect, useState } from "react";
import CrudService from "./service/Service";
import Modal from "./components/Modal";

const App = () => {
  const [modal, setModal] = useState({ open: false, editing: null });
  
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const user = await CrudService.getUser();
        console.log("Succ:", user);
      } catch (e) {
        console.error("Err:", e.message);
      }
    };
    fetchUser();
  }, []);
    function openAdd() {
    setModal({ open: true, editing: null });
  }
  function openEdit(user) {
    setModal({ open: true, editing: user });
  }
  function closeModal() {
    setModal({ open: false, editing: null });
  }


  return (
    <div className="min-h-screen bg-slate-50">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold tracking-tight text-blue-500">Users</h1>
            <button className="btn btn-primary" onClick={openAdd}>+ Add user</button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <div className="mb-4 flex items-center justify-between gap-3 ">
          <div className="relative w-full max-w-sm">
            <input type="text" className="input pr-9 text-blue-600"
            placeholder="Search"
            />
            <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-slate-400">
            ⌘K
            </span>
          </div>
        </div>

        <div className="card overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-left text-slate-500">
                <th className="p-3">#</th>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Role</th>
                <th className="p-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody>
              {}
            </tbody>
          </table>
        </div>
      </main>

            <Modal
        open={modal.open}
        title={modal.editing ? "Edit User" : "Add User"}
        onClose={closeModal}
      >
        <h1>Modal</h1>
      </Modal>
    </div>
  );
};

export default App;
