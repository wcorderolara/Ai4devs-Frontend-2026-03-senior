import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Container } from 'react-bootstrap';
import { ArrowLeft } from 'react-bootstrap-icons';
import {
    getPositionCandidates,
    getPositionInterviewFlow,
    InterviewStep,
    PositionCandidate,
    updateCandidateStage,
} from '../services/positionService';
import KanbanColumn from './KanbanColumn';
import LoadingState from './LoadingState';
import ErrorState from './ErrorState';
import EmptyState from './EmptyState';
import './Kanban.css';

type PositionParams = {
    id: string;
};

// Mensajes centralizados: cada texto vive en un único lugar.
const MESSAGES = {
    pageTitleFallback: 'Proceso de la posición',
    loadingProcess: 'Cargando proceso…',
    loadError: 'No se pudo cargar el proceso de la posición.',
    moveError: 'No se pudo guardar el movimiento. Se revirtió el cambio.',
    noStages: 'Esta posición aún no tiene fases configuradas.',
    backLabel: 'Volver a posiciones',
    boardLabel: 'Tablero de candidatos',
    announceMove: (from: string, to: string) =>
        `Candidato movido de ${from} a ${to}.`,
    announceRollback: (to: string) =>
        `Se revirtió el movimiento del candidato a ${to}.`,
};

// El board agrupa candidatos por nombre de etapa. Mantenerlo como source of truth
// permite que un drop sea una mutación atómica (un único setState), sin recalcular
// agrupaciones en cada render.
type Board = Record<string, PositionCandidate[]>;

const buildInitialBoard = (
    candidates: PositionCandidate[],
    stages: InterviewStep[],
): Board => {
    const board: Board = {};
    stages.forEach((stage) => {
        board[stage.name] = [];
    });
    candidates.forEach((candidate) => {
        const bucket = board[candidate.currentInterviewStep];
        if (bucket) {
            bucket.push(candidate);
        }
        // Candidatos sin etapa coincidente se ignoran: representa un dato
        // inconsistente entre backend y flow, no un caso a renderizar.
    });
    return board;
};

type DragInfo = {
    applicationId: number;
    sourceStep: string;
};

const Position: React.FC = () => {
    const { id } = useParams<PositionParams>();
    const navigate = useNavigate();

    const [positionName, setPositionName] = useState<string>('');
    const [stages, setStages] = useState<InterviewStep[]>([]);
    const [board, setBoard] = useState<Board>({});
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [moveError, setMoveError] = useState<string | null>(null);
    const [announcement, setAnnouncement] = useState<string>('');

    const dragInfoRef = useRef<DragInfo | null>(null);

    // Refs para que handleDropCandidate sea estable y no invalide el memo de
    // las columnas no afectadas en cada movimiento.
    const boardRef = useRef<Board>(board);
    const stagesRef = useRef<InterviewStep[]>(stages);
    boardRef.current = board;
    stagesRef.current = stages;

    // Guard contra requests duplicados sobre el mismo applicationId.
    const inFlightRef = useRef<Set<number>>(new Set());

    // Token de carga: ignora resultados de una carga previa cuando se reintenta.
    const loadTokenRef = useRef<number>(0);

    const loadData = useCallback((positionId: string) => {
        const token = ++loadTokenRef.current;
        setIsLoading(true);
        setLoadError(null);

        Promise.all([
            getPositionInterviewFlow(positionId),
            getPositionCandidates(positionId),
        ])
            .then(([flow, candidatesData]) => {
                if (token !== loadTokenRef.current) return;
                const orderedSteps = [...flow.interviewFlow.interviewSteps].sort(
                    (a, b) => a.orderIndex - b.orderIndex,
                );
                setPositionName(flow.positionName);
                setStages(orderedSteps);
                setBoard(buildInitialBoard(candidatesData, orderedSteps));
            })
            .catch(() => {
                if (token !== loadTokenRef.current) return;
                // Mensaje genérico al usuario; el detalle técnico no se expone (OWASP).
                setLoadError(MESSAGES.loadError);
            })
            .finally(() => {
                if (token !== loadTokenRef.current) return;
                setIsLoading(false);
            });
    }, []);

    useEffect(() => {
        if (!id) return;
        loadData(id);
    }, [id, loadData]);

    const handleRetry = useCallback(() => {
        if (!id) return;
        loadData(id);
    }, [id, loadData]);

    const handleCardDragStart = useCallback(
        (applicationId: number, sourceStep: string) => {
            dragInfoRef.current = { applicationId, sourceStep };
        },
        [],
    );

    const handleCardDragEnd = useCallback(() => {
        dragInfoRef.current = null;
    }, []);

    // Único camino para mover un candidato. DnD y menú "Mover a…" delegan aquí
    // para garantizar mismo optimistic update, mismo rollback y misma dedupe.
    const moveCandidate = useCallback(
        (applicationId: number, sourceStep: string, targetStep: string) => {
            if (sourceStep === targetStep) return;
            if (inFlightRef.current.has(applicationId)) return;

            const currentBoard = boardRef.current;
            const currentStages = stagesRef.current;

            const targetStage = currentStages.find(
                (s) => s.name === targetStep,
            );
            const source = currentBoard[sourceStep];
            const candidate = source?.find(
                (c) => c.applicationId === applicationId,
            );
            if (!targetStage || !source || !candidate) return;

            const previousBoard = currentBoard;

            const optimisticBoard: Board = {
                ...currentBoard,
                [sourceStep]: source.filter(
                    (c) => c.applicationId !== applicationId,
                ),
                [targetStep]: [
                    ...(currentBoard[targetStep] ?? []),
                    { ...candidate, currentInterviewStep: targetStep },
                ],
            };
            setBoard(optimisticBoard);
            setMoveError(null);
            setAnnouncement(MESSAGES.announceMove(sourceStep, targetStep));

            inFlightRef.current.add(applicationId);

            updateCandidateStage(
                candidate.id,
                candidate.applicationId,
                targetStage.id,
            )
                .catch(() => {
                    setBoard(previousBoard);
                    setMoveError(MESSAGES.moveError);
                    setAnnouncement(MESSAGES.announceRollback(sourceStep));
                })
                .finally(() => {
                    inFlightRef.current.delete(applicationId);
                });
        },
        [],
    );

    const handleDropCandidate = useCallback(
        (targetStep: string) => {
            const info = dragInfoRef.current;
            dragInfoRef.current = null;
            if (!info) return;
            moveCandidate(info.applicationId, info.sourceStep, targetStep);
        },
        [moveCandidate],
    );

    const handleBack = () => {
        navigate('/positions');
    };

    const showBoard = !isLoading && !loadError;
    const hasStages = stages.length > 0;

    return (
        <Container as="main" fluid className="py-4 px-3 px-md-4">
            <div className="d-flex align-items-center mb-4 gap-3">
                <Button
                    variant="link"
                    className="kanban-back-button p-2 text-decoration-none d-inline-flex align-items-center justify-content-center text-dark"
                    onClick={handleBack}
                    aria-label={MESSAGES.backLabel}
                >
                    <ArrowLeft size={24} aria-hidden="true" />
                </Button>
                <div>
                    <h1 className="h3 mb-0">
                        {positionName || MESSAGES.pageTitleFallback}
                    </h1>
                    <small className="text-muted">ID: {id}</small>
                </div>
            </div>

            {/* Región viva para anunciar movimientos de drag & drop a screen readers. */}
            <div role="status" aria-live="polite" className="visually-hidden">
                {announcement}
            </div>

            {isLoading && <LoadingState label={MESSAGES.loadingProcess} />}

            {!isLoading && loadError && (
                <ErrorState message={loadError} onRetry={handleRetry} />
            )}

            {showBoard && moveError && (
                <ErrorState
                    message={moveError}
                    variant="warning"
                    dismissible
                    onDismiss={() => setMoveError(null)}
                />
            )}

            {showBoard && !hasStages && (
                <EmptyState message={MESSAGES.noStages} />
            )}

            {showBoard && hasStages && (
                <section aria-label={MESSAGES.boardLabel}>
                    <div className="d-flex flex-column flex-md-row gap-3 overflow-md-auto pb-2">
                        {stages.map((stage) => (
                            <KanbanColumn
                                key={stage.id}
                                stage={stage}
                                candidates={board[stage.name] ?? []}
                                allStages={stages}
                                onCardDragStart={handleCardDragStart}
                                onCardDragEnd={handleCardDragEnd}
                                onDropCandidate={handleDropCandidate}
                                onMoveCandidate={moveCandidate}
                            />
                        ))}
                    </div>
                </section>
            )}
        </Container>
    );
};

export default Position;
