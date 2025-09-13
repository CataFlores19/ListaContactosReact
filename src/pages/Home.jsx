import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export const Home = () => {
  const navigate = useNavigate();

  useEffect(() => {
    navigate('/contacts');
  }, [navigate]);

  return (
    <div className="text-center mt-5">
      <h1>Cargando...</h1>
    </div>
  );
}; 