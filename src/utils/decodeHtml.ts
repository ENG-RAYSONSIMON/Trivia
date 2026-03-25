export function decodeHtmlEntities(value: string): string {
    const parser = new DOMParser();
    const decodedString = parser.parseFromString(value, "text/html");

    return decodedString.documentElement.textContent ?? value;
}