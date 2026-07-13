import { createStore } from "vuex";

// State
const state = {
  authenticated: false,
};

// Getters 
const getters = {};

// Mutations
const mutations = {
  SET_AUTH(state, auth) {
    state.authenticated = auth;
  },
};

// Actions
const actions = {
  setAuth({ commit }, auth) {
    commit("SET_AUTH", auth);
  },
  initializeAuth({ commit }) {
    const token =
      localStorage.getItem("access_token") ||
      sessionStorage.getItem("access_token");
    if (token) {
      commit("SET_AUTH", true);
    }
  },
};
// Store
const store = createStore({
  state,
  getters,
  actions,
  mutations,
});

export default store;
