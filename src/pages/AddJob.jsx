import {useState} from "react";
import {useNavigate} from "react-router-dom";
import {useJobs} from "../context/JobContext";
import { useAlert } from "../components/Alerts.jsx";

export default function AddJob() {
    const {dispatch} = useJobs();
    const { showAlert } = useAlert();
    const navigate = useNavigate();

    // Unified form state
    const [form, setForm] = useState({
        title: "",
        company: "",
        description: "",
        location: "",
        status: "",
    });

    // Generic handler
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const newJob = {
            id: Date.now(),
            ...form,
        };

        dispatch({type: "ADD_JOB", payload: newJob});
        showAlert("Job added successfully!", "success");
        navigate("/");
    };
    return (
        <div className="p-8 min-h-screen bg-linear-to-t bg-cover from-white from-60% to-purple-300 dark:from-black dark:to-purple-950 flex flex-col justify-center items-center transition-colors duration-300">
            <div className="border bg-white border-gray-300 dark:bg-slate-950/80 dark:backdrop-blur dark:text-white dark:border-purple-900 rounded-3xl shadow-xl p-8 pb-0 w-full md:w-1/2">
                <h1 className="text-3xl dark:text-white font-bold mb-4 text-center">Add New Job</h1>

                <form
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-3 py-6 w-full"
                >
                    {/* Job Title */}
                    <input
                        type="text"
                        required={true}
                        name="title"
                        placeholder="Job Title"
                        value={form.title}
                        onChange={handleChange}
                        className="w-full p-2 border bg-white border-gray-300 dark:bg-slate-900 dark:text-white dark:border-purple-900 rounded-3xl"
                    />

                    {/* Company */}
                    <input
                        type="text"
                        name="company"
                        required={true}
                        placeholder="Company"
                        value={form.company}
                        onChange={handleChange}
                        className="w-full p-2 border bg-white border-gray-300 dark:bg-slate-900 dark:text-white dark:border-purple-900 rounded-3xl"
                    />

                    {/* Location */}
                    <input
                        type="text"
                        name="location"
                        required={true}
                        placeholder="Location"
                        value={form.location}
                        onChange={handleChange}
                        className="w-full p-2 border bg-white border-gray-300 dark:bg-slate-900 dark:text-white dark:border-purple-900 rounded-3xl"
                    />

                    {/* Status */}
                    <select
                        name="status"
                        value={form.status}
                        required={true}
                        onChange={handleChange}
                        className="w-full p-2 border bg-white border-gray-300 dark:bg-slate-900 dark:text-white dark:border-purple-900 rounded-3xl"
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
                        className="w-full p-2 border bg-white border-gray-300 dark:bg-slate-900 dark:text-white dark:border-purple-900 rounded-3xl"
                        style={{minHeight: "100px"}}
                    />

                    {/* Submit Button */}
                    <button className="mt-8 w-full cursor-pointer text-white bg-purple-600 hover:bg-purple-300 hover:text-purple-900 dark:hover:bg-purple-950 dark:hover:text-purple-200 font-semibold py-4 rounded-full transition-colors duration-200">
                        Save Job
                    </button>
                </form>
            </div>
        </div>
    );
}
