import React, { createContext, useContext, useEffect, useReducer } from "react";

const JobContext = createContext();

const initialState = {
    jobs: []
};

// Update Jobs
function jobReducer(state, action) {
    switch (action.type) {
        case "ADD_JOB":
            return { ...state, jobs: [...state.jobs, action.payload] };

        case "SET_JOBS":
            return { ...state, jobs: action.payload };

        case "DELETE_JOB":
            return {
                ...state,
                jobs: state.jobs.filter((job) => job.id !== action.payload)
            };

        case "UPDATE_JOB":
            return {
                ...state,
                jobs: state.jobs.map(job =>
                    job.id === action.payload.id ? { ...action.payload } : job
                ),
            };


        default:
            return state;
    }
}

// Initial job list from localStorage
function init() {
    try {
        const stored = localStorage.getItem("jobs");
        if (stored) {
            return { jobs: JSON.parse(stored) };
        }
    } catch (err) {
        console.error("Failed to parse jobs from localStorage:", err);
    }
    return initialState;
}

export function JobProvider({ children }) {

    const [state, dispatch] = useReducer(jobReducer, undefined, init);

    // Add new jobs to current localStorage
    useEffect(() => {
        try {
            localStorage.setItem("jobs", JSON.stringify(state.jobs));
        } catch (err) {
            console.error("Failed to save jobs to localStorage:", err);
        }
    }, [state.jobs]);

    return (
        <JobContext.Provider value={{ ...state, dispatch }}>
            {children}
        </JobContext.Provider>
    );
}

export function useJobs() {
    return useContext(JobContext);
}
