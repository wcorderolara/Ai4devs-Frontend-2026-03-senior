import React from 'react';
import { Spinner } from 'react-bootstrap';

export type LoadingStateProps = {
    label: string;
};

const LoadingState: React.FC<LoadingStateProps> = ({ label }) => {
    return (
        <div
            className="d-flex justify-content-center align-items-center py-5"
            role="status"
            aria-live="polite"
        >
            <Spinner animation="border" />
            <span className="visually-hidden">{label}</span>
        </div>
    );
};

export default LoadingState;
