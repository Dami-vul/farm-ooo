export function initAuth(ui) {
    const STORAGE_KEY = 'fresh_harvest_user';

    let currentUser = JSON.parse(localStorage.getItem(STORAGE_KEY)) || null;

    function login(email, password) {
        // Mock login
        if (email && password) {
            currentUser = {
                id: 'u_' + Date.now(),
                email: email,
                name: email.split('@')[0]
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(currentUser));
            ui.updateAuth(currentUser);
            return { success: true };
        }
        return { success: false, message: 'Invalid credentials' };
    }

    function register(name, email, password) {
        // Mock register
        if (email && password && name) {
            currentUser = {
                id: 'u_' + Date.now(),
                email: email,
                name: name
            };
            localStorage.setItem(STORAGE_KEY, JSON.stringify(currentUser));
            ui.updateAuth(currentUser);
            return { success: true };
        }
        return { success: false, message: 'Please fill all fields' };
    }

    function logout() {
        currentUser = null;
        localStorage.removeItem(STORAGE_KEY);
        ui.updateAuth(null);
        window.location.hash = '#home';
    }

    function getUser() {
        return currentUser;
    }

    // Initial check
    ui.updateAuth(currentUser);

    return {
        login,
        register,
        logout,
        getUser
    };
}
