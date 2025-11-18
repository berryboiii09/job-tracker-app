import {useState} from "react";
import {useJobs} from "../context/JobContext";
import JobCard from "../components/JobCard";
import {Link} from "react-router-dom";
import {PlusSquareIcon , FileBracesCorner} from "lucide-react";
import StatusCounters from "../components/StatusCounters";

export default function Dashboard() {
    const {jobs} = useJobs();

    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("");

    // Filtered jobs based on search + status
    const filteredJobs = jobs.filter(job => {
        const matchesSearch =
            job.title.toLowerCase().includes(searchTerm.toLowerCase());

        const matchesStatus =
            statusFilter === "" || job.status === statusFilter;

        return matchesSearch && matchesStatus;
    });

    return (
        <div className="p-8 min-h-screen bg-linear-to-t bg-cover from-white from-60%  to-purple-300 dark:from-black dark:to-purple-950 transition-colors duration-300">
            <div className="md:flex md:justify-between md:items-center mb-6 pb-6">
                <h1 className="text-3xl font-bold dark:text-white pb-5 md:pb-0">Dashboard</h1>

                <div className="flex items-center gap-4">
                    <button className="text-white bg-purple-700 rounded-xl px-3 py-2 hover:bg-purple-400 hover:text-purple-950 dark:hover:bg-purple-900 dark:hover:text-purple-300 transition-colors duration-300">
                        <Link className="flex justify-between gap-2" to="/add">Add Job <PlusSquareIcon/></Link>
                    </button>
                    <div className="text-white bg-green-600 rounded-xl px-3 py-2 hover:bg-green-300 hover:text-green-900 dark:hover:bg-green-900 dark:hover:text-green-300 transition-colors duration-300"><Link className="flex justify-between gap-2" to="/settings">Export/Import Jobs<FileBracesCorner/></Link></div>
                </div>
            </div>
            {/* Search + Filter Row */}
            <div className="flex flex-col md:flex-row items-center justify-center gap-4 pb-6">

                {/* Search Input */}
                <input
                    type="text"
                    placeholder="Search by job title..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full md:w-1/2 p-2 border border-gray-300 bg-white dark:bg-slate-950 dark:text-white dark:border-purple-900 rounded-3xl shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                />

                {/* Filter Dropdown */}
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="p-2.5 border border-gray-300 bg-white dark:bg-slate-950 dark:text-white dark:border-purple-900 rounded-3xl shadow-sm focus:ring-2 focus:ring-purple-400"
                >
                    <option value="">All Statues</option>
                    <option value="Applied 📩">Applied</option>
                    <option value="Interviewing 💬">Interviewing</option>
                    <option value="Offer 📫">Offer</option>
                    <option value="Rejected ❌">Rejected</option>
                </select>
            </div>
            <div className="pb-6"><StatusCounters jobs={jobs} /></div>

            {/* Jobs List */}
            <div className="grid gap-4 md:grid-cols-3">
                {filteredJobs.map(job => (
                    <JobCard key={job.id} job={job} />
                ))}

                {filteredJobs.length === 0 && (
                    <p className="text-gray-600 dark:text-gray-300 col-span-full text-center">
                        No matching job applications...
                    </p>
                )}
            </div>
        </div>
    );
}
