export default function UserCard({ user }) {
  return (
    <div className="card">
      {/* Profile Icon */}
      <div className="avatar">
        👤
      </div>

      <h3>Name: {user.name}</h3>
      <p><strong>Job Title:</strong> {user.username}</p>
      <p><strong>Department:</strong> {user.company.name}</p>
      <p><strong>Office Phone:</strong> {user.phone}</p>
      <p><strong>Email:</strong> {user.email}</p>
    </div>
  );
}