export const getLocalData = (key, fallback = []) => {
    try {
        const storedData = localStorage.getItem(key);
        return storedData ? JSON.parse(storedData) : fallback;
    } catch {
        return fallback;
    }
};

export const saveLocalData = (key, data) => {
    localStorage.setItem(key, JSON.stringify(data));
};