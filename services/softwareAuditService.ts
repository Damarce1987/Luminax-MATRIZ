import { CodeAuditReport, UnitTestSuite, CodeRefactorReport, SecurityAuditReport, RequirementAnalysis, CodeIntegrityReport } from "../types";

export const analyzeRequirements = async (description: string, stakeholders: string): Promise<RequirementAnalysis> => {
    try {
        const response = await fetch("/api/gemini/analyze-requirements", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ description, stakeholders }),
        });
        
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || "Error analyzing requirements");
        }

        const analysis = await response.json();
        return {
            ...analysis,
            originalDescription: description,
            timestamp: new Date().toISOString()
        };
    } catch (error) {
        console.error("Error in Requirement Analysis:", error);
        throw error;
    }
};

export const auditCode = async (code: string, language: 'python' | 'javascript' | 'typescript'): Promise<CodeAuditReport> => {
    try {
        const response = await fetch("/api/gemini/audit-code", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code, language }),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || "Error auditing code");
        }

        const report = await response.json();
        return {
            ...report,
            language,
            timestamp: new Date().toISOString()
        };
    } catch (error) {
        console.error("Error in Software Audit:", error);
        throw error;
    }
};

export const generateUnitTests = async (code: string, language: string): Promise<UnitTestSuite> => {
    try {
        const response = await fetch("/api/gemini/generate-unit-tests", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code, language }),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || "Error generating unit tests");
        }

        const suite = await response.json();
        return {
            ...suite,
            language,
            timestamp: new Date().toISOString()
        };
    } catch (error) {
        console.error("Error generating unit tests:", error);
        throw error;
    }
};

export const refactorCode = async (code: string, language: string): Promise<CodeRefactorReport> => {
    try {
        const response = await fetch("/api/gemini/refactor-code", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ code, language }),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || "Error refactoring code");
        }

        const report = await response.json();
        return {
            ...report,
            language,
            timestamp: new Date().toISOString()
        };
    } catch (error) {
        console.error("Error in Code Refactoring:", error);
        throw error;
    }
};

export const auditSecurityDependencies = async (dependenciesRaw: string): Promise<SecurityAuditReport> => {
    try {
        const response = await fetch("/api/gemini/security-audit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ dependenciesRaw }),
        });

        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.error || "Error in security audit");
        }

        const report = await response.json();
        return {
            ...report,
            timestamp: new Date().toISOString()
        };
    } catch (error) {
        console.error("Error in Security Audit:", error);
        throw error;
    }
};

export const scanCodeIntegrity = async (): Promise<CodeIntegrityReport> => {
    try {
        const response = await fetch("/api/audit/code-integrity");
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || "Error scanning code integrity");
        }
        return await response.json();
    } catch (error) {
        console.error("Error in Code Integrity Scan:", error);
        throw error;
    }
};
