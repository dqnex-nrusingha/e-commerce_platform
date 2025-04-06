import { Outlet } from "react-router-dom";
import ProtectedRoute from "../ProtectedRoute/ProtectedRoute";
import SideBar from "./SideBar";

const AdminLayout = () => {
  return (
    <ProtectedRoute>
      <div className="flex">
        <SideBar />
        <div className="flex-1 p-4">
          <Outlet />
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default AdminLayout;
