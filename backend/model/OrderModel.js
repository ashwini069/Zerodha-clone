const{ model } = require("mongoose");

const { OrderSchema } = require('../schemas/OrderSchema');

const OrderSchema =new model("order",OrderSchema);

module.exports = {OrderModel};