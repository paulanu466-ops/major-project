export function redactName(value) {
    return value ? `${value.trim().charAt(0)}***` : "";
}

export function redactEmail(value) {
    const [localPart, domain] = value.trim().split("@");
    if (!localPart || !domain) return "[REDACTED]";
    return `${localPart.charAt(0)}***@${domain}`;
}

export function redactPhone(value) {
    return value.trim() ? "[REDACTED]" : "";
}
