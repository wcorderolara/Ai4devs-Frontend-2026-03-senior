import React, { forwardRef } from 'react';
import { Card, Dropdown } from 'react-bootstrap';
import { StarFill, ThreeDotsVertical } from 'react-bootstrap-icons';
import { PositionCandidate } from '../services/positionService';

export type CandidateCardProps = {
    candidate: PositionCandidate;
    // DnD-ready: cuando se integre drag & drop, el wrapper podrá pasar ref y handlers nativos.
    draggable?: boolean;
    onDragStart?: React.DragEventHandler<HTMLElement>;
    onDragEnd?: React.DragEventHandler<HTMLElement>;
    // Alternativa accesible por teclado al drag & drop:
    // si moveTargets y onMove vienen definidos se renderiza un menú "Mover a…".
    moveTargets?: string[];
    onMove?: (targetStep: string) => void;
};

type ScoreStyle = { bg: string; text: string };

// Score → variante visual. `text: dark` corrige el contraste insuficiente
// del fondo amarillo de Bootstrap con texto blanco (falla WCAG AA).
const scoreStyle = (score: number): ScoreStyle => {
    if (score >= 4) return { bg: 'success', text: 'white' };
    if (score >= 3) return { bg: 'warning', text: 'dark' };
    return { bg: 'secondary', text: 'white' };
};

const CandidateCard = forwardRef<HTMLDivElement, CandidateCardProps>(
    (
        {
            candidate,
            draggable,
            onDragStart,
            onDragEnd,
            moveTargets,
            onMove,
        },
        ref,
    ) => {
        const scoreLabel = candidate.averageScore.toFixed(1);
        const style = scoreStyle(candidate.averageScore);
        const hasMoveMenu = !!(onMove && moveTargets && moveTargets.length > 0);

        return (
            <Card
                ref={ref}
                as="article"
                aria-label={`Candidato ${candidate.fullName}, puntuación ${scoreLabel}`}
                aria-roledescription={draggable ? 'Tarjeta arrastrable' : undefined}
                draggable={draggable}
                onDragStart={onDragStart}
                onDragEnd={onDragEnd}
                // tabIndex permite que la card sea alcanzable por teclado
                // para lectura por screen reader y para abrir el menú de acciones.
                tabIndex={draggable || hasMoveMenu ? 0 : undefined}
                className="mb-2 shadow-sm"
                style={draggable ? { cursor: 'grab' } : undefined}
            >
                <Card.Body className="p-2 d-flex justify-content-between align-items-center gap-2">
                    <span
                        className="fw-semibold small text-truncate"
                        title={candidate.fullName}
                    >
                        {candidate.fullName}
                    </span>
                    <div className="d-flex align-items-center gap-2 flex-shrink-0">
                        <span
                            className={`badge bg-${style.bg} text-${style.text} d-inline-flex align-items-center gap-1`}
                        >
                            <StarFill size={10} aria-hidden="true" />
                            <span className="visually-hidden">Puntuación:</span>
                            {scoreLabel}
                        </span>
                        {hasMoveMenu && (
                            <Dropdown align="end">
                                <Dropdown.Toggle
                                    as="button"
                                    variant="link"
                                    className="btn btn-link p-0 text-muted border-0 d-inline-flex"
                                    aria-label={`Mover ${candidate.fullName} a otra fase`}
                                    // Evita iniciar un drag accidental al activar el menú.
                                    draggable={false}
                                >
                                    <ThreeDotsVertical aria-hidden="true" />
                                </Dropdown.Toggle>
                                <Dropdown.Menu>
                                    <Dropdown.Header>Mover a:</Dropdown.Header>
                                    {moveTargets!.map((target) => (
                                        <Dropdown.Item
                                            key={target}
                                            onClick={() => onMove!(target)}
                                        >
                                            {target}
                                        </Dropdown.Item>
                                    ))}
                                </Dropdown.Menu>
                            </Dropdown>
                        )}
                    </div>
                </Card.Body>
            </Card>
        );
    },
);

CandidateCard.displayName = 'CandidateCard';

// React.memo evita re-render de cards no afectadas durante un drag.
export default React.memo(CandidateCard);
