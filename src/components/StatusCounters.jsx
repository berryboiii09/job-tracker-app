export default function StatusCounters({ jobs }) {
    const counts = {
        all: jobs.length,
        applied: jobs.filter(j => j.status === "Applied 📩").length,
        interviewing: jobs.filter(j => j.status === "Interviewing 💬").length,
        offer: jobs.filter(j => j.status === "Offer 📫").length,
        rejected: jobs.filter(j => j.status === "Rejected ❌").length,
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8 text-center">
            {Object.entries(counts).map(([label, count]) => (
                <div key={label} className="bg-white dark:bg-slate-950 border border-gray-300 dark:border-purple-900 p-4 rounded-2xl shadow">
                    <p className="text-gray-600 dark:text-gray-300 text-sm capitalize">
                        {label}
                    </p>
                    <h2 className="text-2xl font-bold dark:text-white">{count}</h2>
                </div>
            ))}
        </div>
    );
}
