import { useParams, useNavigate } from "react-router-dom";
import { useJobs } from "../context/JobContext";
import  {useAlert} from "../components/Alerts.jsx";

export default function JobDetails() {
    const { id } = useParams();
    const { jobs, dispatch } = useJobs();
    const { showAlert } = useAlert();
    const navigate = useNavigate();

    const job = jobs.find(j => j.id === Number(id));

    if (!job) return <p className="p-8">Job not found...</p>;

    const handleDelete = () => {
        const confirmed = window.confirm("Are you sure you want to delete this job?");
        if (!confirmed) return;

        dispatch({ type: "DELETE_JOB", payload: job.id });
        showAlert("Job deleted!", "error");
        navigate("/");
    };

    return (
        <div className="p-8 min-h-screen bg-linear-to-t bg-cover from-white from-60% to-purple-300 dark:from-black dark:to-purple-950 flex flex-col justify-center items-center transition-colors duration-300">
            <div className="border bg-white border-gray-300 dark:bg-slate-950/80 dark:backdrop-blur dark:text-white dark:border-purple-900 rounded-3xl shadow-xl p-8 w-full md:w-1/2">
                <h1 className="text-3xl dark:text-white font-bold mb-4 text-center">Job Details</h1>

                <div className="space-y-6">
                    {/* Job Title */}
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2 dark:text-gray-400">Job Title</label>
                        <div className="rounded-full px-6 py-3 text-black text-xl dark:text-white">
                            {job.title}
                        </div>
                    </div>

                    {/* Company */}
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2 dark:text-gray-400">Company</label>
                        <div className="rounded-full px-6 py-3 text-black text-xl dark:text-white">
                            {job.company}
                        </div>
                    </div>

                    {/* Location */}
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2 dark:text-gray-400">Location</label>
                        <div className="rounded-full px-6 py-3 text-black text-xl dark:text-white">
                            {job.location || "Not specified"}
                        </div>
                    </div>

                    {/* Status */}
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2 dark:text-gray-400">Status</label>
                        <div className="rounded-full px-6 py-3 text-black text-xl dark:text-white">
                            {job.status}
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-medium text-gray-600 mb-2 dark:text-gray-400">Description</label>
                        <div className="rounded-3xl px-6 py-4 text-black text-xl min-h-32 dark:text-white">
                            {job.description || "No description provided"}
                        </div>
                    </div>
                </div>
                <div className="flex justify-center items-center gap-4">
                {/* Delete Button */}
                <button
                    onClick={handleDelete}
                    className="mt-8 w-full text-white cursor-pointer bg-red-600 hover:bg-red-300 hover:text-red-900 dark:hover:bg-red-950 dark:hover:text-red-200 font-semibold py-4 rounded-full transition-colors duration-200"
                >
                    Delete Job
                </button>
                <button
                    onClick={() => navigate(`/edit/${job.id}`)}
                    className="mt-6 w-full text-purple-600 border border-purple-600 cursor-pointer hover:bg-purple-600 hover:text-white dark:hover:bg-purple-900 font-semibold py-4 rounded-full transition-colors duration-200">
                    Edit Job
                </button>
                </div>
            </div>
        </div>
    );
}