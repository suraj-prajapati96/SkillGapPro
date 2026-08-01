export default function EmployerOverview({ dbUser, jobs, shortlists }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Dashboard Overview</h2>

      <p className="text-gray-600">
        Welcome {dbUser?.companyName || "Company"} 👋
      </p>

      <div className="mt-4 space-y-2">
        <p>📌 Jobs Posted: {jobs.length}</p>
        <p>⭐ Shortlisted Candidates: {shortlists.length}</p>
      </div>
    </div>
  );
}
