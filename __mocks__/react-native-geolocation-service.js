module.exports = {
  getCurrentPosition: (success, error, options) => {
    if (typeof success === 'function') {
      success({ coords: { latitude: 0, longitude: 0 } });
    }
  },
  watchPosition: () => 1,
  clearWatch: () => {},
  stopObserving: () => {},
};
