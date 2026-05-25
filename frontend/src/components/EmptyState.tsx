import React from 'react';

export type EmptyStateProps = {
    message: string;
    // `compact` se usa cuando el empty state vive dentro de un contenedor
    // pequeño (ej. el body de una columna kanban).
    compact?: boolean;
};

const EmptyState: React.FC<EmptyStateProps> = ({ message, compact = false }) => {
    const className = compact
        ? 'text-muted small'
        : 'text-muted text-center py-4';
    return <div className={className}>{message}</div>;
};

export default EmptyState;
