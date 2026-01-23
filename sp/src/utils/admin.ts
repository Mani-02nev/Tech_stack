// Admin configuration
export const ADMIN_EMAIL = 'karuppasamy.murugesan02@gmail.com';

/**
 * Check if a user is an admin
 */
export const isAdmin = (email: string | null | undefined): boolean => {
    return email === ADMIN_EMAIL;
};

/**
 * Check if current user has admin privileges
 */
export const checkAdminAccess = (userEmail: string | null | undefined): boolean => {
    if (!userEmail) return false;
    return isAdmin(userEmail);
};
