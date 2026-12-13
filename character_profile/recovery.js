(function (root) {
  'use strict';
  const M = typeof module !== 'undefined' ? require('./model.js') : root.CharacterProfile;

  function recover(saved, backup) {
    const current = saved == null ? M.defaults() : M.validate(saved);
    if (!backup || JSON.stringify(current) !== JSON.stringify(M.defaults())) {
      return {profile: current, restored: false};
    }
    return {profile: M.validate(backup), restored: true};
  }

  const api = {recover};
  if (typeof module !== 'undefined') module.exports = api;
  else root.CharacterProfileRecovery = api;
})(globalThis);
