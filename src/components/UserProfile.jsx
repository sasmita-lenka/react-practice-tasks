export default function UserProfile({ username, age, isAdmin = false }) {
  return (
    <div>
      <h2>{username}</h2>
      <p>Age: {age}</p>
      <p>Role: {isAdmin ? "Admin" : "User"}</p>
    </div>
  );
}