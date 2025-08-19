exports.validateEmail = (email) => /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email);

exports.validatePassword = (password) =>
  /^(?=.*[A-Z])(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,16}$/.test(password);

exports.validateName = (name) => name.length >= 20 && name.length <= 60;

exports.validateAddress = (address) => address.length <= 400;