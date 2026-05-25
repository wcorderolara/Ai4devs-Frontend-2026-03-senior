import React from 'react';
import { Alert, Button } from 'react-bootstrap';

export type ErrorStateProps = {
    message: string;
    onRetry?: () => void;
    retryLabel?: string;
    dismissible?: boolean;
    onDismiss?: () => void;
    variant?: 'danger' | 'warning';
};

const ErrorState: React.FC<ErrorStateProps> = ({
    message,
    onRetry,
    retryLabel = 'Reintentar',
    dismissible = false,
    onDismiss,
    variant = 'danger',
}) => {
    return (
        <Alert
            variant={variant}
            role="alert"
            dismissible={dismissible}
            onClose={onDismiss}
            className="d-flex justify-content-between align-items-center gap-2 flex-wrap"
        >
            <span>{message}</span>
            {onRetry && (
                <Button
                    size="sm"
                    variant={`outline-${variant}`}
                    onClick={onRetry}
                >
                    {retryLabel}
                </Button>
            )}
        </Alert>
    );
};

export default ErrorState;
