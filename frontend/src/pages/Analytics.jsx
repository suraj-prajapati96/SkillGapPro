export default function Analytics({ jobs, shortlists }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Analytics</h2>

      <p>Total Jobs: {jobs.length}</p>
      <p>Total Shortlists: {shortlists.length}</p>
    </div>
  );
}
