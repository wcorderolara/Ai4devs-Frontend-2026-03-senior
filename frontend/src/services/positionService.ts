// Base URL centralizada por entorno (api-standards / security-guidelines).
// Fallback a localhost para mantener el comportamiento actual del repo.
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3010';

export type InterviewStep = {
    id: number;
    interviewFlowId: number;
    interviewTypeId: number;
    name: string;
    orderIndex: number;
};

export type InterviewFlow = {
    id: number;
    description: string;
    interviewSteps: InterviewStep[];
};

export type PositionInterviewFlowResponse = {
    positionName: string;
    interviewFlow: InterviewFlow;
};

export type PositionCandidate = {
    id: number;
    applicationId: number;
    fullName: string;
    // El backend devuelve el `name` de la etapa, no su id.
    currentInterviewStep: string;
    averageScore: number;
};

export const getPositionInterviewFlow = async (
    positionId: string,
): Promise<PositionInterviewFlowResponse> => {
    const response = await fetch(
        `${API_BASE_URL}/position/${encodeURIComponent(positionId)}/interviewflow`,
    );

    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }

    return response.json() as Promise<PositionInterviewFlowResponse>;
};

export const getPositionCandidates = async (
    positionId: string,
): Promise<PositionCandidate[]> => {
    const response = await fetch(
        `${API_BASE_URL}/position/${encodeURIComponent(positionId)}/candidates`,
    );

    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }

    return response.json() as Promise<PositionCandidate[]>;
};

// Backend: PUT /candidates/:id  -> body { applicationId, currentInterviewStep: <stepId> }
// El backend espera el id numérico de la etapa, no el nombre.
export const updateCandidateStage = async (
    candidateId: number,
    applicationId: number,
    interviewStepId: number,
): Promise<void> => {
    const response = await fetch(
        `${API_BASE_URL}/candidates/${candidateId}`,
        {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                applicationId,
                currentInterviewStep: interviewStepId,
            }),
        },
    );

    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }
};
