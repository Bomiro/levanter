"use strict";
class Base {
  constructor(client) {
    var clientProperty = {
      clientKey: "client"
    };
    var propertyDescriptor = {
      get: () => client
    };
    Object.defineProperty(this, clientProperty.clientKey, propertyDescriptor);
  }
  _clone() {
    return Object.assign(Object.create(this), this);
  }
  _patch(messageData) {
    return messageData;
  }
}
module.exports = Base;
