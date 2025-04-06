import { useSelector } from "react-redux";
import { RootState } from "../../Redux/Store";
import { FC, ReactNode } from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute: FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useSelector<RootState, UserState>(state => state.userSlice);

  return user?.role === "admin" ? (
    <>{children}</>
  ) : (
    <Navigate to="/" />
  );
};

export default ProtectedRoute;
