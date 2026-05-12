/**
 * App Context - Central state management for the entire app
 * Manages challans, ledger entries, bilties, and auth state
 */

import React, { createContext, useContext, useReducer, useMemo } from 'react';
import { mockChallans, mockLedgerEntries, mockBilties } from '../services/mockData';
import { generateId } from '../utils/formatters';

// ── Action Types ──────────────────────────────────────────────
const ActionTypes = {
  // Auth
  LOGIN: 'LOGIN',
  LOGOUT: 'LOGOUT',
  SIGNUP: 'SIGNUP',

  // Challan
  ADD_CHALLAN: 'ADD_CHALLAN',
  DELETE_CHALLAN: 'DELETE_CHALLAN',

  // Ledger
  ADD_LEDGER: 'ADD_LEDGER',
  DELETE_LEDGER: 'DELETE_LEDGER',

  // Bilty
  ADD_BILTY: 'ADD_BILTY',
  DELETE_BILTY: 'DELETE_BILTY',

  // UI
  SET_LOADING: 'SET_LOADING',
};

// ── Initial State ─────────────────────────────────────────────
const initialState = {
  isAuthenticated: false,
  user: null,
  challans: mockChallans,
  ledgerEntries: mockLedgerEntries,
  bilties: mockBilties,
  isLoading: false,
};

// ── Reducer ───────────────────────────────────────────────────
const appReducer = (state, action) => {
  switch (action.type) {
    case ActionTypes.LOGIN:
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload,
      };
    case ActionTypes.LOGOUT:
      return {
        ...state,
        isAuthenticated: false,
        user: null,
      };
    case ActionTypes.SIGNUP:
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload,
      };
    case ActionTypes.ADD_CHALLAN:
      return {
        ...state,
        challans: [{ ...action.payload, id: generateId() }, ...state.challans],
      };
    case ActionTypes.DELETE_CHALLAN:
      return {
        ...state,
        challans: state.challans.filter((c) => c.id !== action.payload),
      };
    case ActionTypes.ADD_LEDGER:
      return {
        ...state,
        ledgerEntries: [{ ...action.payload, id: generateId() }, ...state.ledgerEntries],
      };
    case ActionTypes.DELETE_LEDGER:
      return {
        ...state,
        ledgerEntries: state.ledgerEntries.filter((l) => l.id !== action.payload),
      };
    case ActionTypes.ADD_BILTY:
      return {
        ...state,
        bilties: [{ ...action.payload, id: generateId() }, ...state.bilties],
      };
    case ActionTypes.DELETE_BILTY:
      return {
        ...state,
        bilties: state.bilties.filter((b) => b.id !== action.payload),
      };
    case ActionTypes.SET_LOADING:
      return {
        ...state,
        isLoading: action.payload,
      };
    default:
      return state;
  }
};

// ── Context ───────────────────────────────────────────────────
const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const actions = useMemo(
    () => ({
      login: (email, password) => {
        // Mock login - accept any credentials
        dispatch({
          type: ActionTypes.LOGIN,
          payload: {
            id: '1',
            name: 'Broshall',
            email: email || 'user@broshall.com',
          },
        });
      },
      logout: () => dispatch({ type: ActionTypes.LOGOUT }),
      signup: (name, email) => {
        dispatch({
          type: ActionTypes.SIGNUP,
          payload: { id: generateId(), name, email },
        });
      },
      addChallan: (challan) =>
        dispatch({ type: ActionTypes.ADD_CHALLAN, payload: challan }),
      deleteChallan: (id) =>
        dispatch({ type: ActionTypes.DELETE_CHALLAN, payload: id }),
      addLedgerEntry: (entry) =>
        dispatch({ type: ActionTypes.ADD_LEDGER, payload: entry }),
      deleteLedgerEntry: (id) =>
        dispatch({ type: ActionTypes.DELETE_LEDGER, payload: id }),
      addBilty: (bilty) =>
        dispatch({ type: ActionTypes.ADD_BILTY, payload: bilty }),
      deleteBilty: (id) =>
        dispatch({ type: ActionTypes.DELETE_BILTY, payload: id }),
      setLoading: (loading) =>
        dispatch({ type: ActionTypes.SET_LOADING, payload: loading }),
    }),
    []
  );

  // Calculate total outstanding amount from challans
  const totalOutstanding = useMemo(
    () => state.challans.reduce((sum, c) => sum + (c.amount || 0), 0),
    [state.challans]
  );

  const value = useMemo(
    () => ({
      ...state,
      ...actions,
      totalOutstanding,
    }),
    [state, actions, totalOutstanding]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

export default AppContext;
