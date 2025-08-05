import React, { useEffect, useState } from "react";
import { useUIStore } from "../stores/uiStore";

const ErrorToast: React.FC = () => {
  const error = useUIStore((s: any) => s.error);
  const setError = useUIStore((s: any) => s.setError);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (error) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        setError(null);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [error, setError]);

  if (!visible || !error) return null;

  return (
    <div className="fixed bottom-4 right-4 bg-red-600 text-white p-4 rounded shadow-lg">
      {error}
    </div>
  );
};

export default React.memo(ErrorToast);
