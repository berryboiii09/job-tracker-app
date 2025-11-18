import {useJobs} from "../context/JobContext";
import { useAlert } from "../components/Alerts.jsx";

export default function Settings() {
    const {jobs, dispatch} = useJobs();
    const { showAlert } = useAlert();

    // Export JSON
    const handleExport = () => {
        const json = JSON.stringify(jobs, null, 2);
        const blob = new Blob([json], {type: "application/json"});
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "jobs.json";
        a.click();
        showAlert("Jobs exported successfully!", "success");
    };

    // Import JSON
    const handleImport = e => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();

        reader.onload = event => {
            try {
                const imported = JSON.parse(event.target.result);
                dispatch({type: "SET_JOBS", payload: imported});
                showAlert("Jobs imported successfully!", "success");
            } catch {
                showAlert("Invalid file format", "error");
            }
        };

        reader.readAsText(file);
    };

    return (
        <div
            className="p-8 min-h-screen bg-linear-to-t bg-cover from-white from-60% to-purple-300 dark:from-black dark:to-purple-950 flex justify-center items-center transition-colors duration-300">
            <div className="border bg-white border-gray-300 dark:bg-slate-950/80 dark:backdrop-blur dark:text-white dark:border-purple-900 rounded-3xl shadow-xl p-8 w-full md:w-1/2">
                <h1 className="text-3xl font-bold mb-4 text-center">Export/Import Jobs</h1>

                <div className="py-6 flex flex-col gap-4">
                    <h1>Export Jobs</h1>
                    <button
                        onClick={handleExport}
                        className="mt-8 w-full cursor-pointer text-white bg-green-600 hover:bg-green-300 hover:text-green-900 dark:hover:bg-green-950 dark:hover:text-green-200 font-semibold py-4 rounded-full transition-colors duration-200"
                    >
                        Export Jobs as .json
                    </button>
                    <h1>Import Jobs</h1>
                    <input type="file" accept=".json" onChange={handleImport} className="border border-gray-300 dark:border-purple-900 p-2 cursor-pointer bg-white hover:bg-gray-200 dark:bg-slate-900 dark:hover:bg-slate-800 rounded-full py-4 mt-8 transition-colors duration-200"/>
                </div>
            </div>
        </div>
    );
}
