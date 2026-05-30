module.exports = {
  preset: '@react-native/jest-preset',
};

// Allow transforming some ESM packages in node_modules (e.g. react-redux)
module.exports.transformIgnorePatterns = [
  'node_modules/(?!(@?react-native|react-redux|immer|@reduxjs|react-native-vector-icons|react-native-geolocation-service|react-native-maps|@react-navigation|@gorhom|@react-native|@react-native-community)/)'
];

module.exports.moduleNameMapper = {
  '^react-native-geolocation-service$': '<rootDir>/__mocks__/react-native-geolocation-service.js',
};
