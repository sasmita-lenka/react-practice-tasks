export default function JSXDemo() {
  const name = "Alex";
  const currentYear = new Date().getFullYear();

  return (
    <div>
      <h1 className="title">Welcome, {name}!</h1>
      <p>Current Year: {currentYear}</p>
    </div>
  );
}