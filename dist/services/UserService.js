export function createUserService() {
    let users = [];
    function registerUser(user) {
        users.push(user);
    }
    function getUser(id) {
        return users.find(u => u.id === id);
    }
    function listUsers() {
        return [...users];
    }
    function getProperty(obj, key) {
        return obj[key];
    }
    return { registerUser, getUser, listUsers, getProperty };
}
