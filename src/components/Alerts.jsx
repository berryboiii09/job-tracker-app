import { createContext, useContext, useState } from "react";

const AlertContext = createContext();

export function AlertProvider({ children }) {
    const [alert, setAlert] = useState(null);

    const showAlert = (message, type = "success") => {
        setAlert({ message, type });

        setTimeout(() => {
            setAlert(null);
        }, 3000);
    };

    return (
        <AlertContext.Provider value={{ showAlert }}>
            {children}
            {alert && (
                <div className={`
                    fixed top-20 left-1/2 -translate-x-1/2 z-[9999] px-4 py-3 rounded-xl shadow-lg
                    text-white transition-all duration-300
                    ${alert.type === "success" ? "bg-green-600" : ""}
                    ${alert.type === "error" ? "bg-red-600" : ""}
                    animate-fadeIn
                `}>
                    {alert.message}
                </div>
            )}
        </AlertContext.Provider>
    );
}

export function useAlert() {
    return useContext(AlertContext);
}
