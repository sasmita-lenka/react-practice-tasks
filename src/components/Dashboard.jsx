import UserProfile from "./UserProfile";

export default function Dashboard() {
  const users = [
    { username: "Alex", age: 25, isAdmin: true },
    { username: "Sasmita", age: 23, isAdmin: false },
    { username: "John", age: 30 } // default isAdmin = false
  ];

  return (
    <div>
      {users.map((user, index) => (
        <UserProfile
          key={index}
          username={user.username}
          age={user.age}
          isAdmin={user.isAdmin}
        />
      ))}
    </div>
  );
}