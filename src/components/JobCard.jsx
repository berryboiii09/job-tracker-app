import { Link } from "react-router-dom";

export default function JobCard({ job }) {
    return (
        <Link
            to={`/job/${job.id}`}
            className="block p-4 bg-white shadow rounded-xl border border-gray-300
                       hover:bg-purple-50 dark:bg-slate-950 dark:text-white
                       dark:border-purple-900 dark:hover:bg-purple-950/50
                       transition-all duration-200 ease-in-out cursor-pointer"
        >
            <h2 className="text-xl font-semibold">{job.title}</h2>
            <p className="text-gray-600 dark:text-gray-300">
                Company: {job.company} — Status: {job.status}
            </p>
        </Link>
    );
}
