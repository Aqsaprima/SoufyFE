import { useEffect, useState } from "react";
import Cookies from "js-cookie";

import AdminTaskbar from "../Components/AdminPage/AdminTaskbar";
import ManageCust from "../Components/AdminPage/ManageCust";
import ManageCategory from "../Components/AdminPage/ManageCategory";
import ManageNewStore from "../Components/AdminPage/ManageNewStore";
import ManageOrders from "../Components/AdminPage/ManageOrders";
import ManageGuestBook from "../Components/AdminPage/ManageGuestBook";

function AdminPage() {
  const [mode, setMode] = useState(() => {
    const savedMode = Cookies.get("adminMode");
    return savedMode ? parseInt(savedMode) : 0;
  });

  useEffect(() => {
    Cookies.set("adminMode", mode);
  }, [mode]);

  return (
    <div className="flex">
      <AdminTaskbar changeMode={(newMode) => setMode(newMode)} mode={mode} />
      {mode === 0 && <ManageCust />}
      {mode === 1 && <ManageCategory />}
      {mode === 2 && <ManageNewStore />}
      {mode === 3 && <ManageOrders />}
      {mode === 4 && <ManageGuestBook />}
    </div>
  );
}
export default AdminPage;
