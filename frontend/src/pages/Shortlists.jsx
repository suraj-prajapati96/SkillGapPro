export default function Shortlists({ shortlists }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Shortlisted Candidates</h2>

      {shortlists.length === 0 ? (
        <p className="text-gray-500">No candidates shortlisted</p>
      ) : (
        <ul className="space-y-2">
          {shortlists.map((s, i) => (
            <li key={i} className="border p-3 rounded-lg">
              {s.name || "Candidate"}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
