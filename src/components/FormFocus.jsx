import { useRef, useEffect } from "react";

export default function FormFocus() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div>
      <h2>Form</h2>

      <input ref={inputRef} type="text" placeholder="First Name" />
      <br /><br />

      <input type="text" placeholder="Last Name" />
    </div>
  );
}