export default function EmployerJobs({ jobs }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Jobs</h2>

      {jobs.length === 0 ? (
        <p className="text-gray-500">No jobs posted yet</p>
      ) : (
        <ul className="space-y-2">
          {jobs.map((job, i) => (
            <li key={i} className="border p-3 rounded-lg">
              {job.title || "Untitled Job"}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
