import { useState, useEffect } from 'react';

/**
 * A component that displays error messages with auto-dismiss functionality
 * @param {string} message - The error message to display
 * @param {function} onDismiss - Callback to dismiss the error
 */
const ErrorDisplay = ({ message, onDismiss }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onDismiss();
        }, 5000);

        return () => clearTimeout(timer);
    }, [message, onDismiss]);

    if (!message) return null;

    return (
        <div className="error-display">
            <div className="error-content">
                {/* Display the error message */}
                <span className="error-message">{message}</span>
                {/* Visual progress indicator (for auto-dismiss) */}
                <div className="error-progress"></div>
            </div>
        </div>
    );
};

/**
 * @returns {object} - Contains ErrorDisplay component and control methods
 */

export const useError = () => {
    // State to hold the current error message
    const [errorMessage, setErrorMessage] = useState(null);

    /**
     * Shows an error message
     * @param {string} message - The error message to display
     */
    const showError = (message) => {
        setErrorMessage(message);
    };

    const dismissError = () => {
        setErrorMessage(null);
    };

    return {
        ErrorDisplay: () => (
            <ErrorDisplay
                message={errorMessage}
                onDismiss={dismissError}
            />
        ),
        showError,
        dismissError
    };
};

export default ErrorDisplay;