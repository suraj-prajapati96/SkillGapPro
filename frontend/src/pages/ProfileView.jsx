export default function ProfileView({ dbUser }) {
  return (
    <div>
      <h2 className="text-lg font-bold mb-2">Profile</h2>

      <div className="text-sm text-gray-600 space-y-1">
        <p>
          <strong>Name:</strong> {dbUser?.fullName}
        </p>
        <p>
          <strong>Email:</strong> {dbUser?.email}
        </p>
        <p>
          <strong>Role:</strong> {dbUser?.role}
        </p>
      </div>
    </div>
  );
}
