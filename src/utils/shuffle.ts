export function shuffleArray<T>(items: T[]): T[] {
    const copiedItems = [...items];

    for (let index = copiedItems.length - 1; index > 0; index -= 1) {
        const randomIndex = Math.floor(Math.random() * (index + 1));
        [copiedItems[index], copiedItems[randomIndex]] = [
            copiedItems[randomIndex],
            copiedItems[index],
        ];
    }

    return copiedItems;
}