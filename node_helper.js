var NodeHelper = require('node_helper');
var undici = require('undici');

module.exports = NodeHelper.create({
  start: function () {
    console.log('MMM-DiabetesChanges helper, started...');
  },

  getDates: function (accessCode) {
    var _this = this;
    undici
      .request(`https://api.gfunky.com/change-dates`, {
        method: 'GET',
        headers: {
          'access-code': accessCode,
        },
      })
      .then((dateResponse) =>
        dateResponse.statusCode < 300 ? dateResponse.body : JSON.stringify({})
      )
      .then((dateBody) => dateBody.json())
      .then((dateJson) => {
        _this.sendSocketNotification('GOT_CHANGE_DATES', dateJson);
      })
      .catch((error) => console.error('Error', error));
  },

  socketNotificationReceived: function (notification, payload) {
    if (notification === 'GET_CHANGE_DATES') {
      this.getDates(payload.accessCode);
    }
  },
});
