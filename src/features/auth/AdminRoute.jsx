import { useEffect, useRef } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { afficherToast } from "../ui/uiSlice";

export default function AdminRoute({ children }) {
  const user = useSelector((state) => state.auth.user);
  const location = useLocation();
  const dispatch = useDispatch();
  const toastEnvoye = useRef(false);

  const estAdmin = user?.role === "admin";

  useEffect(() => {
    if (user && !estAdmin && !toastEnvoye.current) {
      toastEnvoye.current = true;
      dispatch(afficherToast({ type: "erreur", message: "Accès réservé" }));
    }
  }, [user, estAdmin, dispatch]);

  if (!user) {
    return <Navigate to="/connexion" replace state={{ from: location }} />;
  }

  if (!estAdmin) {
    return <Navigate to="/" replace />;
  }

  return children ?? <Outlet />;
}