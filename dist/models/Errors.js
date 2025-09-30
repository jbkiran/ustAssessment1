export class ValidationError extends Error {
    constructor(message) {
        super(message);
        this.name = "ValidationError";
    }
}
export class CriticalError extends Error {
    constructor(message) {
        super(message);
        this.name = "CriticalError";
        throw new Error(`Critical Failure: ${message}`);
    }
}
