export type UserRole = 'buyer' | 'admin';

export interface UserContext {
  role: UserRole;
  onRoleChange?: (role: UserRole) => void;
}