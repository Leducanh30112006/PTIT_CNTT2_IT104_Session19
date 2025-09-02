import React, { useEffect, useState } from "react";

export default function Click() {
  const [key, setKey] = useState("");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      setKey(e.key);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <div>
      <span>Phím bạn vừa ấn: {key}</span>
    </div>
  );
}
