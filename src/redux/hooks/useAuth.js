import { useDispatch } from 'react-redux';

import {
  setUser,
  clearUser,
} from '../redux/slices/authSlice';

import {
  loginUser,
  registerUser,
  logoutUser,
} from '../services/firebaseAuth';

const useAuth = () => {
  const dispatch = useDispatch();

  const login = async (
    email,
    password,
  ) => {
    try {
      const response = await loginUser(
        email,
        password,
      );

      dispatch(setUser(response.user));

      return response.user;
    } catch (error) {
      throw error;
    }
  };

  const register = async (
    email,
    password,
  ) => {
    try {
      const response = await registerUser(
        email,
        password,
      );

      dispatch(setUser(response.user));

      return response.user;
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    await logoutUser();

    dispatch(clearUser());
  };

  return {
    login,
    register,
    logout,
  };
};

export default useAuth;
