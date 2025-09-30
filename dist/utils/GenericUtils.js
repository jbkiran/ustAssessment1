export function filterByProperty(arr, key, value) {
    return arr.filter(item => item[key] === value);
}
export function getProperty(obj, key) {
    return obj[key];
}
