import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Card } from 'react-bootstrap';
import {
    InterviewStep,
    PositionCandidate,
} from '../services/positionService';
import CandidateCard from './CandidateCard';
import EmptyState from './EmptyState';
import './Kanban.css';

const EMPTY_COLUMN_MESSAGE = 'Sin candidatos';

export type KanbanColumnProps = {
    stage: InterviewStep;
    candidates: PositionCandidate[];
    // Lista completa de fases del flow, para construir el menú "Mover a…" por card.
    allStages: InterviewStep[];
    onCardDragStart: (applicationId: number, sourceStep: string) => void;
    onCardDragEnd: () => void;
    onDropCandidate: (targetStep: string) => void;
    onMoveCandidate: (
        applicationId: number,
        sourceStep: string,
        targetStep: string,
    ) => void;
};

const KanbanColumn: React.FC<KanbanColumnProps> = ({
    stage,
    candidates,
    allStages,
    onCardDragStart,
    onCardDragEnd,
    onDropCandidate,
    onMoveCandidate,
}) => {
    const headingId = `stage-${stage.id}`;
    const isEmpty = candidates.length === 0;

    // Lista de fases destino para el menú de movimiento por teclado (excluye la actual).
    // Memoizada para que la referencia se mantenga estable entre renders y
    // CandidateCard (memoizada) no se re-renderice innecesariamente.
    const moveTargets = useMemo(
        () =>
            allStages
                .filter((s) => s.name !== stage.name)
                .map((s) => s.name),
        [allStages, stage.name],
    );

    // Contador de profundidad para evitar el bug clásico de dragenter/leave
    // disparándose en hijos: solo togglemos cuando cruzamos el borde real.
    const dragDepth = useRef(0);
    const [isOver, setIsOver] = useState(false);

    const handleDragOver = useCallback((event: React.DragEvent) => {
        event.preventDefault();
    }, []);

    const handleDragEnter = useCallback((event: React.DragEvent) => {
        event.preventDefault();
        dragDepth.current += 1;
        if (dragDepth.current === 1) {
            setIsOver(true);
        }
    }, []);

    const handleDragLeave = useCallback(() => {
        dragDepth.current = Math.max(0, dragDepth.current - 1);
        if (dragDepth.current === 0) {
            setIsOver(false);
        }
    }, []);

    const handleDrop = useCallback(
        (event: React.DragEvent) => {
            event.preventDefault();
            dragDepth.current = 0;
            setIsOver(false);
            onDropCandidate(stage.name);
        },
        [onDropCandidate, stage.name],
    );

    return (
        <Card
            as="section"
            aria-labelledby={headingId}
            className={`kanban-column shadow-sm flex-md-shrink-0${
                isOver ? ' border-primary' : ''
            }`}
            onDragOver={handleDragOver}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            <Card.Header className="bg-light d-flex justify-content-between align-items-center">
                <h2 id={headingId} className="h6 mb-0">
                    {stage.name}
                </h2>
                <span
                    className="badge bg-secondary"
                    aria-label={`${candidates.length} candidatos`}
                >
                    {candidates.length}
                </span>
            </Card.Header>
            <Card.Body>
                {isEmpty ? (
                    <EmptyState message={EMPTY_COLUMN_MESSAGE} compact />
                ) : (
                    candidates.map((candidate) => (
                        <CandidateCard
                            key={candidate.applicationId}
                            candidate={candidate}
                            draggable
                            onDragStart={() =>
                                onCardDragStart(
                                    candidate.applicationId,
                                    stage.name,
                                )
                            }
                            onDragEnd={onCardDragEnd}
                            moveTargets={moveTargets}
                            onMove={(targetStep) =>
                                onMoveCandidate(
                                    candidate.applicationId,
                                    stage.name,
                                    targetStep,
                                )
                            }
                        />
                    ))
                )}
            </Card.Body>
        </Card>
    );
};

export default React.memo(KanbanColumn);
