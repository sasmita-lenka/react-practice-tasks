import { useState } from "react";

export default function SecretMessage() {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div>
      <label>
        <input
          type="checkbox"
          onChange={(e) => setIsChecked(e.target.checked)}
        />
        Show Secret
      </label>

      {isChecked && <p>🎉 This is a secret message!</p>}
    </div>
  );
}