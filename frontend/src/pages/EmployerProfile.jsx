export default function EmployerProfile({ dbUser }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Company Profile</h2>

      <p>
        <strong>Company:</strong> {dbUser.companyName}
      </p>
      <p>
        <strong>Email:</strong> {dbUser.email}
      </p>
    </div>
  );
}
