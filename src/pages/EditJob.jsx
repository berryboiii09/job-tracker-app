import { useParams, useNavigate } from "react-router-dom";
import { useJobs } from "../context/JobContext";
import { useState } from "react";
import { useAlert } from "../components/Alerts.jsx";

export default function EditJob() {
    const { id } = useParams();
    const { jobs, dispatch } = useJobs();
    const { showAlert } = useAlert();
    const navigate = useNavigate();

    const job = jobs.find(j => j.id === Number(id));

    const [form, setForm] = useState({
        title: job.title,
        company: job.company,
        location: job.location,
        status: job.status,
        description: job.description || "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        dispatch({
            type: "UPDATE_JOB",
            payload: {
                id: job.id,
                ...form,
            },
        });
        showAlert("Job updated successfully!", "success");
        navigate(`/job/${job.id}`);
    };

    return (
        <div className="p-8 min-h-screen bg-linear-to-t bg-cover from-white from-60% to-purple-300 dark:from-black dark:to-purple-950 flex flex-col justify-center items-center transition-colors duration-300">
            <div className="border bg-white border-gray-300 dark:bg-slate-950/80 dark:border-purple-900 rounded-3xl shadow-xl p-8 pb-0 w-full md:w-1/2">

                <h1 className="text-3xl font-bold text-center mb-6 dark:text-white">
                    Edit Job
                </h1>

                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-3 py-6 w-full"
                >
                    {/* Job Title */}
                    <input
                        type="text"
                        required
                        name="title"
                        placeholder="Job Title"
                        value={form.title}
                        onChange={handleChange}
                        className="w-full p-2 border bg-white border-gray-300
                        dark:bg-slate-900 dark:text-white dark:border-purple-900 rounded-3xl"
                    />

                    {/* Company */}
                    <input
                        type="text"
                        required
                        name="company"
                        placeholder="Company"
                        value={form.company}
                        onChange={handleChange}
                        className="w-full p-2 border bg-white border-gray-300
                        dark:bg-slate-900 dark:text-white dark:border-purple-900 rounded-3xl"
                    />

                    {/* Location */}
                    <input
                        type="text"
                        required
                        name="location"
                        placeholder="Location"
                        value={form.location}
                        onChange={handleChange}
                        className="w-full p-2 border bg-white border-gray-300
                        dark:bg-slate-900 dark:text-white dark:border-purple-900 rounded-3xl"
                    />

                    {/* Status */}
                    <select
                        name="status"
                        required
                        value={form.status}
                        onChange={handleChange}
                        className="w-full p-2 border bg-white border-gray-300
                        dark:bg-slate-900 dark:text-white dark:border-purple-900 rounded-3xl"
                    >
                        <option value="">Select Status</option>
                        <option value="Applied 📩">Applied</option>
                        <option value="Interviewing 💬">Interviewing</option>
                        <option value="Offer 📫">Offer</option>
                        <option value="Rejected ❌">Rejected</option>
                    </select>

                    {/* Description */}
                    <textarea
                        name="description"
                        placeholder="Description (Optional)"
                        value={form.description}
                        onChange={handleChange}
                        className="w-full p-2 border bg-white border-gray-300
                        dark:bg-slate-900 dark:text-white dark:border-purple-900 rounded-3xl"
                        style={{ minHeight: "100px" }}
                    />

                    {/* Submit Button */}
                    <button className="mt-8 w-full cursor-pointer text-white bg-purple-600
                        hover:bg-purple-300 hover:text-purple-900
                        dark:hover:bg-purple-950 dark:hover:text-purple-200
                        font-semibold py-4 rounded-full transition-colors duration-200"
                    >
                        Update Job
                    </button>
                </form>

            </div>
        </div>
    );
}
