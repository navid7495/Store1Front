import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// User roles
export const USER_ROLES = {
  CUSTOMER: 'customer',
  ADMIN: 'admin',
  SUPER_ADMIN: 'super_admin'
};

// Auth store for managing user authentication
export const useAuthStore = create(
  persist(
    (set, get) => ({
      // State
      user: null,
      isAuthenticated: false,
      loading: false,
      error: null,

      // Actions
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),

      // Login
      login: async (credentials) => {
        set({ loading: true, error: null });
        
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          // Mock authentication - in real app, this would be an API call
          const { email, password } = credentials;
          
          // Demo users for testing
          const demoUsers = [
            {
              id: '1',
              email: 'admin@navidstore.com',
              password: 'admin123',
              role: USER_ROLES.ADMIN,
              profile: {
                firstName: 'مدیر',
                lastName: 'سیستم',
                phone: '09123456789',
                avatar: null,
                dateOfBirth: '1990-01-01',
                gender: 'male'
              }
            },
            {
              id: '2',
              email: 'user@navidstore.com',
              password: 'user123',
              role: USER_ROLES.CUSTOMER,
              profile: {
                firstName: 'علی',
                lastName: 'احمدی',
                phone: '09198765432',
                avatar: null,
                dateOfBirth: '1995-05-15',
                gender: 'male'
              }
            }
          ];

          const foundUser = demoUsers.find(
            user => user.email === email && user.password === password
          );

          if (foundUser) {
            const { password: _, ...userWithoutPassword } = foundUser;
            set({
              user: userWithoutPassword,
              isAuthenticated: true,
              loading: false,
              error: null
            });
            return { success: true };
          } else {
            set({
              loading: false,
              error: 'ایمیل یا رمز عبور اشتباه است'
            });
            return { success: false, error: 'ایمیل یا رمز عبور اشتباه است' };
          }
        } catch (error) {
          set({
            loading: false,
            error: 'خطا در ورود. لطفاً مجدداً تلاش کنید.'
          });
          return { success: false, error: 'خطا در ورود. لطفاً مجدداً تلاش کنید.' };
        }
      },

      // Register
      register: async (userData) => {
        set({ loading: true, error: null });
        
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1500));
          
          const { email, password, firstName, lastName, phone } = userData;
          
          // Check if user already exists (mock check)
          const existingUsers = JSON.parse(localStorage.getItem('navidstore-users') || '[]');
          const userExists = existingUsers.find(user => user.email === email);
          
          if (userExists) {
            set({
              loading: false,
              error: 'این ایمیل قبلاً ثبت شده است'
            });
            return { success: false, error: 'این ایمیل قبلاً ثبت شده است' };
          }

          // Create new user
          const newUser = {
            id: Date.now().toString(),
            email,
            role: USER_ROLES.CUSTOMER,
            profile: {
              firstName,
              lastName,
              phone,
              avatar: null,
              dateOfBirth: '',
              gender: 'unspecified'
            },
            createdAt: new Date().toISOString()
          };

          // Save to localStorage (mock)
          const updatedUsers = [...existingUsers, { ...newUser, password }];
          localStorage.setItem('navidstore-users', JSON.stringify(updatedUsers));

          const { password: _, ...userWithoutPassword } = newUser;
          set({
            user: userWithoutPassword,
            isAuthenticated: true,
            loading: false,
            error: null
          });

          return { success: true };
        } catch (error) {
          set({
            loading: false,
            error: 'خطا در ثبت‌نام. لطفاً مجدداً تلاش کنید.'
          });
          return { success: false, error: 'خطا در ثبت‌نام. لطفاً مجدداً تلاش کنید.' };
        }
      },

      // Logout
      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          error: null
        });
      },

      // Update profile
      updateProfile: async (profileData) => {
        set({ loading: true, error: null });
        
        try {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000));
          
          const currentUser = get().user;
          if (!currentUser) {
            set({
              loading: false,
              error: 'کاربر وارد نشده است'
            });
            return { success: false, error: 'کاربر وارد نشده است' };
          }

          const updatedUser = {
            ...currentUser,
            profile: {
              ...currentUser.profile,
              ...profileData
            }
          };

          set({
            user: updatedUser,
            loading: false,
            error: null
          });

          return { success: true };
        } catch (error) {
          set({
            loading: false,
            error: 'خطا در بروزرسانی پروفایل'
          });
          return { success: false, error: 'خطا در بروزرسانی پروفایل' };
        }
      },

      // Change password
      changePassword: async (passwordData) => {
        set({ loading: true, error: null });
        
        try {
          const { currentPassword, newPassword } = passwordData;
          const currentUser = get().user;
          
          if (!currentUser) {
            set({
              loading: false,
              error: 'کاربر وارد نشده است'
            });
            return { success: false, error: 'کاربر وارد نشده است' };
          }

          // Mock password verification
          // In real app, this would verify against stored hash
          const demoUsers = JSON.parse(localStorage.getItem('navidstore-users') || '[]');
          const storedUser = demoUsers.find(user => user.id === currentUser.id);
          
          if (!storedUser || storedUser.password !== currentPassword) {
            set({
              loading: false,
              error: 'رمز عبور فعلی اشتباه است'
            });
            return { success: false, error: 'رمز عبور فعلی اشتباه است' };
          }

          // Update password
          const updatedUsers = demoUsers.map(user => 
            user.id === currentUser.id 
              ? { ...user, password: newPassword }
              : user
          );
          
          localStorage.setItem('navidstore-users', JSON.stringify(updatedUsers));

          set({
            loading: false,
            error: null
          });

          return { success: true };
        } catch (error) {
          set({
            loading: false,
            error: 'خطا در تغییر رمز عبور'
          });
          return { success: false, error: 'خطا در تغییر رمز عبور' };
        }
      },

      // Get user orders
      getUserOrders: () => {
        const currentUser = get().user;
        if (!currentUser) return [];

        const allOrders = JSON.parse(localStorage.getItem('navidstore-orders') || '[]');
        return allOrders.filter(order => 
          order.userId === currentUser.id || 
          order.shippingInfo?.email === currentUser.email
        );
      },

      // Check if user has role
      hasRole: (role) => {
        const currentUser = get().user;
        return currentUser?.role === role;
      },

      // Check if user is admin
      isAdmin: () => {
        return get().hasRole(USER_ROLES.ADMIN) || get().hasRole(USER_ROLES.SUPER_ADMIN);
      },

      // Clear error
      clearError: () => set({ error: null })
    }),
    {
      name: 'navidstore-auth',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated
      })
    }
  )
);

// Selectors for better performance
export const useUser = () => useAuthStore((state) => state.user);
export const useIsAuthenticated = () => useAuthStore((state) => state.isAuthenticated);
export const useAuthLoading = () => useAuthStore((state) => state.loading);
export const useAuthError = () => useAuthStore((state) => state.error);

// Action hooks
export const useAuthActions = () => {
  const store = useAuthStore();
  return {
    login: store.login,
    register: store.register,
    logout: store.logout,
    updateProfile: store.updateProfile,
    changePassword: store.changePassword,
    getUserOrders: store.getUserOrders,
    hasRole: store.hasRole,
    isAdmin: store.isAdmin,
    clearError: store.clearError,
  };
};

export default useAuthStore;